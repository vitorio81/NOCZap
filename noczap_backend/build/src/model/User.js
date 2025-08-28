"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(attributes) {
        this.id = attributes.id;
        this.name = attributes.name;
        this.email = attributes.email;
        this.password = attributes.password;
        this.status = attributes.status;
        this.role = attributes.role;
        this.createdAt = attributes.createdAt;
        this.updatedAt = attributes.updatedAt;
    }
    static findAll() {
        return [...this.users];
    }
    static findById(id) {
        var _a;
        return (_a = this.users.find((user) => user.id === id)) !== null && _a !== void 0 ? _a : null;
    }
    static create(attributes) {
        const { name, email, password, status, role } = attributes;
        const NewUser = new User({
            id: this.sequence++,
            name,
            email,
            password,
            status,
            role,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        this.users.push(NewUser);
        return NewUser;
    }
    static update(id, attributes) {
        const { name, email, password, status, role } = attributes;
        const user = this.findById(id);
        if (!user)
            return null;
        if (name !== undefined)
            user.name = name;
        if (email !== undefined)
            user.email = email;
        if (password !== undefined)
            user.password = password;
        if (status !== undefined)
            user.status = status;
        if (role !== undefined)
            user.updatedAt = new Date();
        return user;
    }
    static delete(id) {
        const index = this.users.findIndex((user) => user.id === id);
        if (index === -1)
            return null;
        return this.users.splice(index, 1)[0];
    }
}
exports.User = User;
User.sequence = 1;
