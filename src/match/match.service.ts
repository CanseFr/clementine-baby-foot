import { Injectable } from '@nestjs/common';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MatchService {
  constructor(private prisma: PrismaService) {}

  create(createMatchDto: CreateMatchDto) {
    return 'This action adds a new match';
    // return this.prisma.match.create({ data: createMatchDto });
  }

  findAll() {
    return this.prisma.match.findMany();
  }

  findOne(id: string) {
    return this.prisma.match.findUnique({
      where: { id },
    });
  }

  update(id: number, updateMatchDto: UpdateMatchDto) {
    return `This action updates a #${id} match`;
    // return this.prisma.article.update({
    //   where: { id },
    //   data: updateArticleDto,
    // });
  }

  remove(id: string) {
    return this.prisma.match.delete({
      where: { id },
    });
  }
}
