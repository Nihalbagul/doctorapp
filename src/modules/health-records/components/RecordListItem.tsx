import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { Badge, ListItem } from '@/shared/ui';
import { formatRecordDate } from '@/shared/utils/formatDate';

import { RECORD_RENDER_INFO } from '../domain/recordRenderers';
import type { HealthRecord } from '../domain/types';

interface RecordListItemProps {
  record: HealthRecord;
  onPress: (recordId: string) => void;
}

function RecordListItemBase({ record, onPress }: RecordListItemProps) {
  const { t } = useTranslation();
  const info = RECORD_RENDER_INFO[record.type];

  return (
    <ListItem
      title={record.title}
      subtitle={formatRecordDate(record.date)}
      onPress={() => onPress(record.id)}
      leading={<Text style={{ fontSize: 22 }}>{info.glyph}</Text>}
      trailing={
        <View style={{ alignItems: 'flex-end', gap: 4 }}>
          <Badge label={t(info.labelKey)} tone={info.tone} />
        </View>
      }
    />
  );
}

export const RecordListItem = memo(RecordListItemBase);
