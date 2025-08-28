import { query } from "../config/pool";
import bcrypt from "bcrypt";

interface UserAttributes {
  id: number;
  name: string;
  email: string;
  password: string;
  status: "active" | "inactive";
  isAdmin: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class User {
  id: number;
  name: string;
  email: string;
  password: string;
  status: "active" | "inactive";
  isAdmin: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(attributes: UserAttributes) {
    this.id = attributes.id;
    this.name = attributes.name;
    this.email = attributes.email;
    this.password = attributes.password;
    this.status = attributes.status;
    this.isAdmin = attributes.isAdmin;
    this.createdAt = attributes.createdAt;
    this.updatedAt = attributes.updatedAt;
  }

  static async findAll(): Promise<UserAttributes[]> {
    const { rows } = await query(
      `SELECT id, name, email, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt" FROM users`
    );
    return rows as UserAttributes[];
  }

  static async findById(id: number): Promise<UserAttributes | null> {
    const { rows } = await query(
      `SELECT id, name, email, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt" FROM users WHERE id = $1`,
      [id]
    );
    return rows[0] ? (rows[0] as UserAttributes) : null;
  }

  static async findByName(name: string): Promise<UserAttributes | null> {
    const { rows } = await query(
      `SELECT id, name, email, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt" FROM users WHERE name ILIKE $1`,
      [`%${name}%`]
    );
    return rows[0] ? (rows[0] as UserAttributes) : null;
  }

  static async findByEmail(email: string): Promise<UserAttributes | null> {
    const { rows } = await query(
      `SELECT id, name, email, password, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt" FROM users WHERE email = $1`,
      [email]
    );
    return rows[0] ? (rows[0] as UserAttributes) : null;
  }

  static async create(
    attributes: Omit<UserAttributes, "id" | "createdAt" | "updatedAt">
  ): Promise<UserAttributes> {
    const { name, email, password, status, isAdmin } = attributes;
    const createdAt = new Date();
    const updatedAt = new Date();

    const hashedPassword = await bcrypt.hash(password, 10);

    const { rows } = await query(
      `INSERT INTO users (name, email, password, status, is_admin, created_at, updated_at) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING id, name, email, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt"`,
      [name, email, hashedPassword, status, isAdmin, createdAt, updatedAt]
    );
    const user = rows[0] as UserAttributes;
    if (!user) {
      throw new Error("Erro ao criar usuário");
    }

    return user;
  }

  static async update(
    id: number,
    attributes: Partial<Omit<UserAttributes, "id" | "createdAt" | "updatedAt">>
  ): Promise<UserAttributes | null> {
    const user = this.findById(id);
    if (!user) {
      return null;
    }

    const updates: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    // Verifica quais atributos foram fornecidos e adiciona à lista de atualizações
    if (attributes.name !== undefined) {
      updates.push(`name = $${paramIndex++}`);
      values.push(attributes.name);
    }
    if (attributes.email !== undefined) {
      updates.push(`email = $${paramIndex++}`);
      values.push(attributes.email);
    }
    if (attributes.password !== undefined) {
      // Criptografa a nova senha antes de atualizar
      const hashedPassword = await bcrypt.hash(attributes.password, 10);
      updates.push(`password = $${paramIndex++}`);
      values.push(hashedPassword);
    }
    if (attributes.status !== undefined) {
      updates.push(`status = $${paramIndex++}`);
      values.push(attributes.status);
    }
    if (attributes.isAdmin !== undefined) {
      updates.push(`isAdmin = $${paramIndex++}`);
      values.push(attributes.isAdmin);
    }

    // Sempre atualiza o updatedAt
    updates.push(`updated_at = $${paramIndex++}`);
    values.push(new Date());

    // Se não houver nada para atualizar (além do updatedAt), pode retornar o usuário existente
    if (updates.length === 0) {
      return user;
    }

    // Adiciona o ID do usuário como o último valor para a cláusula WHERE
    values.push(id);

    const setClause = updates.join(", ");
    const sql = `UPDATE users SET ${setClause} WHERE id = $${paramIndex} RETURNING id, name, email, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt"`;

    const { rows } = await query(sql, values);

    // Retorna o usuário atualizado do banco de dados
    return rows[0] || null;
  }

  static async delete(id: number): Promise<UserAttributes | null> {
    const user = await this.findById(id);
    if (!user) {
      return null;
    }

    const { rows } = await query(
      `DELETE FROM users WHERE id = $1 RETURNING id, name, email`,
      [id]
    );
    const userDeleted = rows[0] ? (rows[0] as UserAttributes) : null;
    return userDeleted;
  }
}
