import { query } from '../config/pool';

interface AdminAttributes {
    id: number;
    userId: number;
    assignedAt: Date;
};

export class Admin {
    id: number;
    userId: number;
    assignedAt: Date;
    constructor(attributes: AdminAttributes) {
        this.id = attributes.id;
        this.userId = attributes.userId;
        this.assignedAt = attributes.assignedAt;
    }

    static async findAll(): Promise<AdminAttributes[]> {
        const { rows } = await query(`SELECT id, name, email, status, role, created_at AS "createdAt", updated_at AS "updatedAt" FROM users`);
        return rows as AdminAttributes[];
    }

    static async findById(userId: number): Promise<AdminAttributes | null> {
        const { rows } = await query(`SELECT id, user_id AS "userId", assigned_at AS "assignedAt" FROM admins WHERE id = $1`, [userId]);
        return rows[0] ? (rows[0] as AdminAttributes) : null;
    }

    static async create(
        attributes: Omit<AdminAttributes, "id" | "assignedAt">
    ): Promise<AdminAttributes> {
        const { userId } = attributes;
        const assignedAt = new Date();
        const { rows } = await query(
            `INSERT INTO admins (user_id, assigned_at) VALUES ($1, $2) RETURNING id, user_id AS "userId", assigned_at AS "assignedAt"`,
            [userId, assignedAt]
        );
        const admin = rows[0] as AdminAttributes;
        if (!admin) {
            throw new Error("Failed to create admin");
        }
        return admin;
    }

    static async delete(id: number): Promise<AdminAttributes | null> {
        const admin = await this.findById(id);
        if (!admin) {
            throw new Error("Admin not found");
        }  
        const {rows} = await query(`DELETE FROM admins WHERE id = $1`, [id]);
        const adminDeleted = rows[0] ? (rows[0] as AdminAttributes) : null;
        return adminDeleted;
    }
};