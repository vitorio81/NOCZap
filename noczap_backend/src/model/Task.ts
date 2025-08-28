import { query } from "../config/pool";

interface TaskAttributes {
  id: number;
  title: string;
  description: string;
  status: "waiting" | "in progress" | "completed";
  priority: "low" | "medium" | "high";
  assignedUserId?: number;
  term: Date;
  createdAt: Date;
  updatedAt: Date;
}

export class Task {
  id: number;
  title: string;
  description: string;
  status: "waiting" | "in progress" | "completed";
  priority: "low" | "medium" | "high";
  term: Date;
  createdAt: Date;
  updatedAt: Date;

  constructor(attributes: TaskAttributes) {
    this.id = attributes.id;
    this.title = attributes.title;
    this.description = attributes.description;
    this.status = attributes.status;
    this.priority = attributes.priority;
    this.term = attributes.term;
    this.createdAt = attributes.createdAt;
    this.updatedAt = attributes.updatedAt;
  }

  static async findAll(): Promise<TaskAttributes[]> {
    const { rows } = await query(
      `SELECT id, title, description, status, priority, term, created_at AS "createdAt", updated_at AS "updatedAt" FROM tasks`
    );
    return rows as TaskAttributes[];
  }

  static async findById(id: number): Promise<TaskAttributes | null> {
    const { rows } = await query(
      `
     SELECT id, title, description, status, priority, term, created_at AS "createdAt", updated_at AS "updatedAt" FROM tasks WHERE id = $1
    `,
      [id]
    );
    return rows[0] ? (rows[0] as TaskAttributes) : null;
  }

  static async create(
    attributes: Omit<TaskAttributes, "id" | "createdAt" | "updatedAt">
  ): Promise<TaskAttributes> {
    const { title, description, status, priority, term } = attributes;
    const createdAt = new Date();
    const updatedAt = new Date();

    const { rows } = await query(
      `
      INSERT INTO tasks (title, description, status, priority, term, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, title, description, status, priority, term, created_at AS "createdAt", updated_at AS "updatedAt"`,
      [title, description, status, priority, term, createdAt, updatedAt]
    );

    const task = rows[0] as TaskAttributes;
    if (!task) {
      throw new Error("Failed to create task");
    }
    return task;
  }

  static async update(
    id: number,
    attributes: Partial<Omit<TaskAttributes, "id" | "createdAt" | "updatedAt">>
  ): Promise<TaskAttributes | null> {
    const task = await this.findById(id);
    if (!task) return null;

    const updates: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    if (attributes.title !== undefined) {
      updates.push(`title = $${paramIndex++}`);
      values.push(attributes.title);
    }
    if (attributes.description !== undefined) {
      updates.push(`description = $${paramIndex++}`);
      values.push(attributes.description);
    }
    if (attributes.status !== undefined) {
      updates.push(`status = $${paramIndex++}`);
      values.push(attributes.status);
    }
    if (attributes.priority !== undefined) {
      updates.push(`priority = $${paramIndex++}`);
      values.push(attributes.priority);
    }
    if (attributes.term !== undefined) {
      updates.push(`term = $${paramIndex++}`);
      values.push(attributes.term);
    }
    updates.push(`updated_at = $${paramIndex++}`);
    values.push(new Date());

    if (updates.length === 0) {
      return task;
    }
    values.push(id);

    const setClause = updates.join(", ");
    const sql = `UPDATE tasks SET ${setClause} WHERE id = $${paramIndex} RETURNING id, title, description, status, priority, term, created_at AS "createdAt", updated_at AS "updatedAt"`;

    const { rows } = await query(sql, values);

    return rows[0] || null;
  }

  static async delete(id: number): Promise<TaskAttributes | null> {
    const task = await this.findById(id);
    if (!task) {
      return null;
    }

    const { rows } = await query(
      `DELETE FROM tasks WHERE id = $1 RETURNING id, title, status, priority`,
      [id]
    );
    const taskDeleted = rows[0] ? (rows[0] as TaskAttributes) : null;
    return taskDeleted;
  }
}
