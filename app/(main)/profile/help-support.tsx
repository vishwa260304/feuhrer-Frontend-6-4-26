import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '@/components/common/Header';
import { SUPPORT_EMAIL, SUPPORT_PHONE } from '@/utils/constants';
import { Colors } from '@/theme/colors';
import { BorderRadius, Shadow, Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

const FAQ_ITEMS = [
  {
    id: 'apply',
    question: 'How do I apply for a loan?',
    answer:
      'Choose a loan product, complete the required details, and submit the application for review.',
  },
  {
    id: 'documents',
    question: 'What documents are needed?',
    answer:
      'PAN is required first. Additional documents may include Aadhaar, income proof, and bank statements depending on the product.',
  },
  {
    id: 'emi',
    question: 'How is EMI calculated?',
    answer:
      'EMI is calculated using the approved loan amount, interest rate, and selected tenure through the standard reducing-balance formula.',
  },
];

export default function HelpSupportScreen() {
  const [openItemId, setOpenItemId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Help & Support" showBack />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Contact Support</Text>
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={18} color={Colors.primary} />
            <Text style={styles.infoText}>{SUPPORT_PHONE}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={18} color={Colors.primary} />
            <Text style={styles.infoText}>{SUPPORT_EMAIL}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>FAQs</Text>
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openItemId === item.id;
            return (
              <React.Fragment key={item.id}>
                <TouchableOpacity
                  style={styles.accordionHeader}
                  onPress={() => setOpenItemId(isOpen ? null : item.id)}
                >
                  <Text style={styles.question}>{item.question}</Text>
                  <Ionicons
                    name={isOpen ? 'chevron-up' : 'chevron-down'}
                    size={18}
                    color={Colors.textSecondary}
                  />
                </TouchableOpacity>
                {isOpen && <Text style={styles.answer}>{item.answer}</Text>}
                {index < FAQ_ITEMS.length - 1 && <View style={styles.divider} />}
              </React.Fragment>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  content: {
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  cardTitle: {
    ...Typography.headingSmall,
    color: Colors.textPrimary,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  infoText: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  question: {
    flex: 1,
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
  },
  answer: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: -Spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },
});
