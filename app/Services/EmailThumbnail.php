<?php

namespace App\Services;

/**
 * Makes small JPEG copies of uploaded product photos so emails can carry them inline.
 * Gmail and Outlook fetch remote images through their own proxies, which the site's
 * Cloudflare protection can block, so a linked photo often shows up broken.
 */
class EmailThumbnail
{
    public const SIZE = 88;

    /**
     * Return the path of a square thumbnail for an image under public/, or null if it can't be made.
     */
    public function pathFor(string $image): ?string
    {
        if (! str_starts_with($image, '/') || str_contains($image, '..') || ! function_exists('imagecreatetruecolor')) {
            return null;
        }

        $source = public_path(ltrim($image, '/'));
        if (! is_file($source)) {
            return null;
        }

        $directory = storage_path('app/email-thumbnails');
        $target = $directory.'/'.sha1($image.'|'.filemtime($source)).'.jpg';
        if (is_file($target)) {
            return $target;
        }

        $original = @imagecreatefromstring((string) file_get_contents($source));
        if ($original === false) {
            return null;
        }

        $width = imagesx($original);
        $height = imagesy($original);
        $side = min($width, $height);

        $thumbnail = imagecreatetruecolor(self::SIZE, self::SIZE);
        imagefill($thumbnail, 0, 0, imagecolorallocate($thumbnail, 255, 255, 255));
        imagecopyresampled(
            $thumbnail, $original, 0, 0,
            intdiv($width - $side, 2), intdiv($height - $side, 2),
            self::SIZE, self::SIZE, $side, $side
        );

        if (! is_dir($directory)) {
            @mkdir($directory, 0775, true);
        }
        $saved = @imagejpeg($thumbnail, $target, 85);

        return $saved ? $target : null;
    }
}
