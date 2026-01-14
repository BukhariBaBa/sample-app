import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Screenshot } from './screenshot.entity';
import { ScreenshotService } from './screenshot.service';

@Module({
  imports: [TypeOrmModule.forFeature([Screenshot])],
  providers: [ScreenshotService],
  exports: [ScreenshotService],
})
export class ScreenshotModule {}
