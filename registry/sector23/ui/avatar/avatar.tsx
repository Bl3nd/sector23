"use client";

import { Avatar as BaseAvatar } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { avatar } from "./avatar.styles";

type AvatarProps = BaseAvatar.Root.Props;

function Avatar({ className, ...props }: AvatarProps) {
  return (
    <BaseAvatar.Root
      data-slot="avatar"
      className={mergeClassName(avatar().root(), className)}
      {...props}
    />
  );
}

type AvatarImageProps = BaseAvatar.Image.Props;

function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <BaseAvatar.Image
      data-slot="avatar-image"
      className={mergeClassName(avatar().image(), className)}
      {...props}
    />
  );
}

type AvatarFallbackProps = BaseAvatar.Fallback.Props;

function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <BaseAvatar.Fallback
      data-slot="avatar-fallback"
      className={mergeClassName(avatar().fallback(), className)}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback };
