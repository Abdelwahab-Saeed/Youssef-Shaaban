import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

enum ROLE_ENUM {
    admin = 'admin',
    user = 'user',
    guest = 'guest'
}

@Entity()
export class User {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    firstname: string;

    @Column()
    lastname: string;

    @Column({
        unique: true
    })
    username: string;

    @Column({
        unique: true
    })
    email: string;

    @Column()
    password: string;

    @Column({
        type: 'enum',
        enum: ROLE_ENUM,
        default: ROLE_ENUM.guest
    })
    role: ROLE_ENUM;

    @Column({ default: true})
    isActive: boolean;

    @Column({ nullable: true, default: null })
    profileImageUrl: string;
}