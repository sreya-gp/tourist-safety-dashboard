import React from "react";
import {
  Document,
  Page,
  Text,
  StyleSheet,
  View,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 12, fontFamily: "Helvetica" },
  section: { marginBottom: 20 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 12, textAlign: "center" },
  label: { fontWeight: "bold" },
  row: { marginBottom: 6 },
});

export default function EFIRDocument({ incident }) {
  return (
    <Document>
      <Page style={styles.page}>
        <Text style={styles.title}>Electronic First Information Report (E-FIR)</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Incident ID:</Text>
          <Text>{incident?.id}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Tourist Name:</Text>
          <Text>{incident?.touristName}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Incident Type:</Text>
          <Text>{incident?.type}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Priority:</Text>
          <Text>{incident?.priority}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Status:</Text>
          <Text>{incident?.status}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Time Reported:</Text>
          <Text>{incident?.timeReported}</Text>
        </View>

        {/* add more form fields as needed */}
      </Page>
    </Document>
  );
}
