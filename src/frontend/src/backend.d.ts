import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Exercise {
    name: string;
    exerciseType: {
        __kind__: "timed";
        timed: {
            durationSeconds: bigint;
        };
    } | {
        __kind__: "weightAndReps";
        weightAndReps: {
            weight: number;
            reps: bigint;
        };
    };
}
export interface Routine {
    id: string;
    name: string;
    exercises: Array<Exercise>;
}
export interface WorkoutSession {
    exercises: Array<Exercise>;
    timestamp: bigint;
    routineId: string;
}
export interface UserProfile {
    fitnessGoals?: string;
    name: string;
    email?: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createRoutine(id: string, name: string, exercises: Array<Exercise>): Promise<Routine>;
    deleteRoutine(id: string): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getRoutine(id: string): Promise<Routine | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWorkoutHistory(): Promise<Array<WorkoutSession>>;
    isCallerAdmin(): Promise<boolean>;
    listRoutines(): Promise<Array<Routine>>;
    logWorkoutSession(session: WorkoutSession): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateRoutine(id: string, name: string, exercises: Array<Exercise>): Promise<Routine>;
}
