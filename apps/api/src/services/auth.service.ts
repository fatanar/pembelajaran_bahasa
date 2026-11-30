import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import prisma from '../prisma';
import { generateToken, AuthUserPayload } from '../lib/auth';
import config from '../config';
import { MailService } from './mail.service';

export class AuthService {
  static async register(data: {
    email: string;
    password: string;
    name: string;
  }) {
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existing) {
      throw new Error('Email sudah terdaftar. Silakan gunakan email lain.');
    }

    const assignedRole = 'USER';
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        name: data.name,
        role: assignedRole,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    const token = generateToken({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    return { user, token };
  }

  static async login(data: { email: string; password: string; loginAs?: 'USER' | 'ADMIN' }) {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new Error('Email atau password salah.');
    }

    const isValidPassword = await bcrypt.compare(data.password, user.password);
    if (!isValidPassword) {
      throw new Error('Email atau password salah.');
    }

    if (data.loginAs === 'ADMIN' && user.role !== 'ADMIN') {
      throw new Error('Akun ini bukan akun Admin. Silakan masuk melalui tab Login User.');
    }

    if (data.loginAs === 'USER' && user.role === 'ADMIN') {
      throw new Error('Akun ini terdaftar sebagai Admin. Silakan masuk melalui tab Login Admin.');
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      token,
    };
  }

  static async getProfile(userId: number) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        progress: {
          include: {
            chapter: {
              select: {
                id: true,
                number: true,
                title: true,
                titleJa: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      throw new Error('Pengguna tidak ditemukan.');
    }

    return user;
  }

  static async forgotPassword(email: string) {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!user) {
      throw new Error('Akun dengan email tersebut tidak ditemukan.');
    }

    // Clean up old tokens
    await prisma.passwordResetToken.deleteMany({
      where: { email: user.email },
    });

    // Create 32-byte hex token (expires in 1 hour)
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await prisma.passwordResetToken.create({
      data: {
        email: user.email,
        token,
        expiresAt,
      },
    });

    const resetUrl = `${config.frontendUrl}/reset-password?token=${token}`;
    await MailService.sendPasswordResetEmail(user.email, resetUrl, user.name);

    return {
      message: 'Tautan reset kata sandi telah dikirim ke email Anda.',
      email: user.email,
      resetUrl: config.nodeEnv === 'development' ? resetUrl : undefined,
    };
  }

  static async verifyResetToken(token: string) {
    if (!token) {
      throw new Error('Token reset tidak valid.');
    }

    const tokenRecord = await prisma.passwordResetToken.findUnique({
      where: { token },
    });

    if (!tokenRecord) {
      throw new Error('Tautan reset kata sandi tidak valid atau sudah digunakan.');
    }

    if (new Date() > tokenRecord.expiresAt) {
      await prisma.passwordResetToken.delete({ where: { token } });
      throw new Error('Tautan reset kata sandi telah kedaluwarsa. Silakan minta tautan baru.');
    }

    return {
      valid: true,
      email: tokenRecord.email,
    };
  }

  static async resetPassword(data: { token: string; password: string }) {
    const { token, password } = data;
    if (!token || !password) {
      throw new Error('Token dan kata sandi baru wajib diisi.');
    }

    if (password.length < 6) {
      throw new Error('Kata sandi baru minimal harus 6 karakter.');
    }

    const tokenRecord = await prisma.passwordResetToken.findUnique({
      where: { token },
    });

    if (!tokenRecord) {
      throw new Error('Tautan reset kata sandi tidak valid atau sudah digunakan.');
    }

    if (new Date() > tokenRecord.expiresAt) {
      await prisma.passwordResetToken.delete({ where: { token } });
      throw new Error('Tautan reset kata sandi telah kedaluwarsa.');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.update({
      where: { email: tokenRecord.email },
      data: { password: hashedPassword },
    });

    // Remove token after successful reset
    await prisma.passwordResetToken.deleteMany({
      where: { email: tokenRecord.email },
    });

    return {
      message: 'Kata sandi berhasil diperbarui. Silakan login dengan kata sandi baru Anda.',
    };
  }
}
