import { defineConfig } from '@playwright/test';
import { createBaseConfig } from './config/launch/base.config';

export default defineConfig(createBaseConfig());
