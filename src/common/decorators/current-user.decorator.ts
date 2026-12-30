import { createParamDecorator, type ExecutionContext } from '@nestjs/common';

export interface AuthenticatedUser {
  id_user: number;
  nama: string;
}

/**
 * Mengambil data petugas yang sedang login dari payload token JWT.
 * Contoh pemakaian di Controller (Anggota 1):
 *   create(@Body() dto: CreatePeminjamanDto, @CurrentUser() user: AuthenticatedUser)
 */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthenticatedUser => {
    const request = ctx.switchToHttp().getRequest<{ user: AuthenticatedUser }>();
    return request.user;
  },
);
