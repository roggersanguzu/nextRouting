import { NextResponse } from "next/server";

type UserV1 = {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
};

export async function GET() {
  const users: UserV1[] = [
    {
      id: "1",
      fullName: "John Doe",
      email: "john.doe@gmail.com",
      createdAt: "2024-01-01T00:00:00Z",
    },
    {
      id: "2",
      fullName: "Jane Smith",
      email: "jame.smith@gmail.com",
      createdAt: "2024-02-01T00:00:00Z",
    },
  ];
  return NextResponse.json(users);
}
