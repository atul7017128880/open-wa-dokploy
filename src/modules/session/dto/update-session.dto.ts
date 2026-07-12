import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, MaxLength, MinLength, Matches } from 'class-validator';

export class UpdateSessionDto {
  @ApiPropertyOptional({
    description: 'New Session ID. Alphanumeric, hyphens and underscores only.',
    example: 'renamed-session',
    minLength: 1,
    maxLength: 64,
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(64)
  @Matches(/^[a-zA-Z0-9-_]+$/, {
    message: 'Session ID can only contain letters, numbers, hyphens and underscores',
  })
  id?: string;

  @ApiPropertyOptional({
    description: 'New unique name for the session (alphanumeric and hyphens only)',
    example: 'my-renamed-bot',
    minLength: 3,
    maxLength: 50,
  })
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  @Matches(/^[a-zA-Z0-9-]+$/, {
    message: 'Session name can only contain letters, numbers, and hyphens',
  })
  name?: string;
}
