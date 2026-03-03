import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  ParseIntPipe,
  UseGuards,
  Request,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';

@Controller('users')
@UseGuards(JwtAuthGuard) // 🔐 Protect all routes by default
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // 🔐 Only authenticated users
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // 🔐 Only authenticated users
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  // 🔐 Only authenticated users
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: CreateUserDto,
  ) {
    return this.usersService.update(id, updateUserDto);
  }

  // 👤 Get Logged-in User Profile
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }

  // 🔥 Admin Only
  @UseGuards(RolesGuard)
  @Roles('admin')
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }
}