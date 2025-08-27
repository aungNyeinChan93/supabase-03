export type Todo = {
    id: string | number;              // UUID
    created_at: string;      // ISO date string
    todo: string;            // Task description
    isCompleted: boolean;    // Status
};