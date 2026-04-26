import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDocumentDto } from './dto/create-document.dto';

export interface DocumentEntity {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Documents service — MVP scaffold.
 *
 * Uses an in-memory array for storage. Persistence layer & full-text
 * search are tracked in v0.2 / v0.3 milestones of ROADMAP.md.
 */
@Injectable()
export class DocumentsService {
  private documents: DocumentEntity[] = [];
  private nextId = 1;

  findAll(): DocumentEntity[] {
    return [...this.documents].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }

  findOne(id: string): DocumentEntity {
    const doc = this.documents.find((d) => d.id === id);
    if (!doc) {
      throw new NotFoundException(`Document ${id} not found`);
    }
    return doc;
  }

  create(dto: CreateDocumentDto): DocumentEntity {
    const now = new Date();
    const doc: DocumentEntity = {
      id: String(this.nextId++),
      title: dto.title,
      content: dto.content ?? '',
      createdAt: now,
      updatedAt: now,
    };
    this.documents.push(doc);
    return doc;
  }

  remove(id: string): DocumentEntity {
    const idx = this.documents.findIndex((d) => d.id === id);
    if (idx === -1) {
      throw new NotFoundException(`Document ${id} not found`);
    }
    const [removed] = this.documents.splice(idx, 1);
    return removed;
  }
}
