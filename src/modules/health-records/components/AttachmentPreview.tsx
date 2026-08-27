import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { showToast } from '@/shared/store/toast.store';
import { useTheme } from '@/shared/theme/ThemeProvider';
import { tintForSeed } from '@/shared/utils/seedColor';

import type { Attachment } from '../domain/types';

interface AttachmentPreviewProps {
  attachment: Attachment;
}

const THUMB_SIZE = 96;

/**
 * Attachments are mock data with fake "mock://" URIs — there's no real file to rasterize.
 * Rather than one flat gray box for every attachment (which is what "documented scope cut"
 * had shipped as), each thumbnail is a deterministic, locally-rendered visual keyed off the
 * attachment id: a layered "photo" look for images, a mini page-with-text-lines look for PDFs.
 * Distinct per attachment, no network dependency (unlike a seeded photo CDN, which would show
 * broken thumbnails offline). Tapping a PDF card would hand off to the system viewer via an
 * Android intent once real files exist.
 */
function ImageThumbnail({ attachment }: { attachment: Attachment }) {
  const { scheme, radius } = useTheme();
  const base = tintForSeed(attachment.id, scheme);
  const accent = tintForSeed(`${attachment.id}-accent`, scheme === 'dark' ? 'light' : 'dark');

  return (
    <View
      style={{
        width: THUMB_SIZE,
        height: THUMB_SIZE,
        borderRadius: radius.md,
        backgroundColor: base,
        overflow: 'hidden',
      }}
      accessibilityLabel={attachment.fileName}
    >
      <View
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          width: 18,
          height: 18,
          borderRadius: 9,
          backgroundColor: accent,
          opacity: 0.55,
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: -12,
          left: -10,
          width: THUMB_SIZE * 0.75,
          height: THUMB_SIZE * 0.55,
          borderRadius: THUMB_SIZE * 0.3,
          backgroundColor: accent,
          opacity: 0.35,
        }}
      />
      <Text style={{ position: 'absolute', top: 6, left: 6, fontSize: 14 }}>🖼️</Text>
    </View>
  );
}

function PdfThumbnail({ attachment }: { attachment: Attachment }) {
  const { palette, scheme, spacing, radius, typography } = useTheme();
  const headerTint = tintForSeed(attachment.id, scheme);
  const lineWidths: `${number}%`[] = ['85%', '95%', '60%'];

  return (
    <Pressable
      onPress={() => showToast('Would open in system PDF viewer', 'info')}
      accessibilityRole="button"
      accessibilityLabel={`Open ${attachment.fileName}`}
      style={{
        width: THUMB_SIZE,
        height: THUMB_SIZE,
        borderRadius: radius.md,
        backgroundColor: palette.surface,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: palette.border,
        overflow: 'hidden',
        padding: spacing.xs,
      }}
    >
      <View
        style={{
          height: 22,
          borderRadius: radius.sm,
          backgroundColor: headerTint,
          marginBottom: spacing.xs,
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingRight: 4,
        }}
      >
        <Text style={{ fontSize: 9, fontWeight: '700', color: palette.text }}>PDF</Text>
      </View>
      {lineWidths.map((width, i) => (
        <View
          key={i}
          style={{
            height: 4,
            width,
            borderRadius: 2,
            backgroundColor: palette.border,
            marginBottom: 4,
          }}
        />
      ))}
      <Text style={[typography.caption, { color: palette.textMuted, fontSize: 10, marginTop: 4 }]} numberOfLines={1}>
        {attachment.fileName}
      </Text>
      <Text style={[typography.caption, { color: palette.textMuted, fontSize: 9 }]}>{attachment.sizeKb} KB</Text>
    </Pressable>
  );
}

function AttachmentPreviewBase({ attachment }: AttachmentPreviewProps) {
  return attachment.kind === 'image' ? (
    <ImageThumbnail attachment={attachment} />
  ) : (
    <PdfThumbnail attachment={attachment} />
  );
}

export const AttachmentPreview = memo(AttachmentPreviewBase);

export function AttachmentRow({ attachments }: { attachments: Attachment[] }) {
  const { spacing } = useTheme();
  if (attachments.length === 0) return null;
  return (
    <View style={{ flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' }}>
      {attachments.map((attachment) => (
        <AttachmentPreview key={attachment.id} attachment={attachment} />
      ))}
    </View>
  );
}
