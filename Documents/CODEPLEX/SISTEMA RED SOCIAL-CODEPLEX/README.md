# API endpoints necesarios - Codeplex

## Posts
GET    /api/posts
POST   /api/posts
DELETE /api/posts/:id

## Likes
POST   /api/posts/:id/like
DELETE /api/posts/:id/like

## Comentarios  
GET    /api/posts/:id/comments
POST   /api/posts/:id/comments
DELETE /api/comments/:id

## Compartir
POST   /api/posts/:id/share

## Estructura esperada de un POST:
{
  id, userId, userName, userAvatar,
  content, mediaUrl, mediaType,
  likesCount, commentsCount, sharesCount,
  isLiked, createdAt
}

## Estructura de un COMENTARIO:
{
  id, postId, userId, userName,
  userAvatar, text, likesCount,
  createdAt
}