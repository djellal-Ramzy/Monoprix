const { IsEmail, IsString, MinLength, IsNotEmpty } = require('class-validator');

class RegisterDto {
  @IsEmail()
  email;

  @IsString()
  @MinLength(8)
  password;

  @IsString()
  @IsNotEmpty()
  firstName;

  @IsString()
  @IsNotEmpty()
  lastName;
}

class LoginDto {
  @IsEmail()
  email;

  @IsString()
  @IsNotEmpty()
  password;
}

class RefreshTokenDto {
  @IsString()
  @IsNotEmpty()
  refreshToken;
}

class ForgotPasswordDto {
  @IsEmail()
  email;
}

class ResetPasswordDto {
  @IsString()
  @IsNotEmpty()
  token;

  @IsString()
  @MinLength(8)
  password;
}

module.exports = {
  RegisterDto,
  LoginDto,
  RefreshTokenDto,
  ForgotPasswordDto,
  ResetPasswordDto,
};
