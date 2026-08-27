import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { Badge, ErrorState, Skeleton, Tag } from '@/shared/ui';
import { formatRecordDate } from '@/shared/utils/formatDate';

import { AttachmentRow } from '../components/AttachmentPreview';
import { RECORD_RENDER_INFO } from '../domain/recordRenderers';
import type { HealthRecord } from '../domain/types';
import { useHealthRecordDetailsQuery } from '../hooks/useHealthRecordsQuery';

interface RecordDetailsScreenProps {
  recordId: string;
}

function TypeSpecificDetails({ record }: { record: HealthRecord }) {
  const { palette, typography, spacing } = useTheme();
  const row = (label: string, value: string) => (
    <View style={{ marginBottom: spacing.sm }}>
      <Text style={[typography.label, { color: palette.textMuted }]}>{label}</Text>
      <Text style={[typography.body, { color: palette.text }]}>{value}</Text>
    </View>
  );

  switch (record.type) {
    case 'lab_report':
      return (
        <>
          {row('Test', record.testName)}
          {row('Result', record.resultSummary)}
          {record.isAbnormal ? <Badge label="Abnormal" tone="danger" /> : <Badge label="Normal" tone="success" />}
        </>
      );
    case 'prescription':
      return (
        <>
          {row('Prescribed by', record.prescribingDoctor)}
          {row('Medications', record.medications.join(', '))}
          {row('Duration', `${record.durationDays} days`)}
        </>
      );
    case 'consultation':
      return (
        <>
          {row('Doctor', record.doctorName)}
          {row('Specialty', record.specialty)}
          {row('Notes', record.notes)}
        </>
      );
    case 'vaccination':
      return (
        <>
          {row('Vaccine', record.vaccineName)}
          {row('Dose', `#${record.doseNumber}`)}
          {record.nextDueDate ? row('Next due', formatRecordDate(record.nextDueDate)) : null}
        </>
      );
    case 'allergy':
      return (
        <>
          {row('Allergen', record.allergen)}
          {row('Reaction', record.reaction)}
          <Badge
            label={record.severity}
            tone={record.severity === 'severe' ? 'danger' : record.severity === 'moderate' ? 'warning' : 'neutral'}
          />
        </>
      );
  }
}

export function RecordDetailsScreen({ recordId }: RecordDetailsScreenProps) {
  const { t } = useTranslation();
  const { palette, spacing, typography } = useTheme();
  const insets = useSafeAreaInsets();
  const query = useHealthRecordDetailsQuery(recordId);

  if (query.isLoading) {
    return (
      <View style={{ padding: spacing.lg, paddingTop: insets.top + spacing.lg, gap: spacing.md }}>
        <Skeleton height={28} width="70%" />
        <Skeleton height={120} />
      </View>
    );
  }

  if (query.isError || !query.data) {
    return <ErrorState error={query.error} onRetry={query.refetch} />;
  }

  const record = query.data;
  const info = RECORD_RENDER_INFO[record.type];

  return (
    <ScrollView style={{ backgroundColor: palette.background, paddingTop: insets.top }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}>
      <View>
        <Badge label={t(info.labelKey)} tone={info.tone} />
        <Text style={[typography.title, { color: palette.text, marginTop: spacing.sm }]}>{record.title}</Text>
        <Text style={[typography.caption, { color: palette.textMuted, marginTop: 2 }]}>{formatRecordDate(record.date)}</Text>
      </View>

      <TypeSpecificDetails record={record} />

      {record.tags.length > 0 ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {record.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </View>
      ) : null}

      <View>
        <Text style={[typography.subtitle, { color: palette.text, marginBottom: spacing.sm }]}>Attachments</Text>
        {record.attachments.length === 0 ? (
          <Text style={[typography.body, { color: palette.textMuted }]}>No attachments</Text>
        ) : (
          <AttachmentRow attachments={record.attachments} />
        )}
      </View>
    </ScrollView>
  );
}
