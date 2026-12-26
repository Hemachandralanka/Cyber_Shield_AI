/**
 * CyberShield AI Alert Generator
 * Generates templates for WhatsApp, SMS, and Bank communications
 */

export const generateWhatsAppLink = (caseId, crimeType, amount, riskLevel, riskScore) => {
  const message = `🛡️ *CyberShield AI — Case Registered*
━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ *Complaint ID:* ${caseId}
📋 *Crime Type:* ${crimeType}
⚠️ *Risk Level:* ${riskLevel}
📊 *Risk Score:* ${riskScore}%
💰 *Amount:* ₹${amount}
━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚨 *IMMEDIATE ACTIONS:*
1️⃣ Call 1930 NOW — mention Complaint ID
2️⃣ Contact bank immediately
3️⃣ Do not delete evidence
━━━━━━━━━━━━━━━━━━━━━━━━━━━
🌐 File online: cybercrime.gov.in
━━━━━━━━━━━━━━━━━━━━━━━━━━━
💙 CyberShield AI is with you.`;

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
};

export const getBankAlertTemplate = (amount, txnId) => {
  return `URGENT FRAUD ALERT — Account: [Last 4 Digits]
Transaction ID: ${txnId || '[UTR/TXN]'}
Amount: ₹${amount} fraudulently transferred.
CyberShield Case ID: [Generated Case ID]
Please freeze account and initiate chargeback.
Complaint filed at cybercrime.gov.in`;
};

export const CRIMES_DATASET = {
    "Maharashtra": 4102,
    "Uttar Pradesh": 3891,
    "Delhi": 3210,
    "Telangana": 2847,
    "Karnataka": 2567
};
