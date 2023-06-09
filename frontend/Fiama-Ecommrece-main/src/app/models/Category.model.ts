export class Category {
    id?: number;
    name: string;
    description: string;
    parent?: string | null;
    children: string[];
}