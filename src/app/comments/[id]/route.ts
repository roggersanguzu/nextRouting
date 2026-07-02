import { comments } from "../data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const comment = comments.find((comment) => comment.id === parseInt(id));
  return Response.json(comment);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const text = await request.json();
  const commentIndex = comments.findIndex(
    (comment) => comment.id === parseInt(id),
  );
  comments[commentIndex] = text;
  return Response.json(comments[commentIndex]);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const commentIndex = comments.findIndex(
    (comment) => comment.id === parseInt(id),
  );
  const deletedComment = comments[commentIndex];
  comments.splice(commentIndex, 1);
  return Response.json(deletedComment);
}
