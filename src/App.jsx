import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Lock,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  FileText,
  AlertCircle,
  Clock,
  Landmark,
  ExternalLink,
  X,
  ChevronRight,
  RefreshCw,
  Ban,
  ArrowLeftRight
} from 'lucide-react';

// Configuration Constants
const SUPPORT_WHATSAPP_NUMBER = '919470251943'; // Replace with live anysettle support WhatsApp number
const RAZORPAY_KEY_ID = ''; // Add live Razorpay Key ID (e.g., 'rzp_live_xxxxxxxxxxxx') here when deploying
const GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzGS5MHjAgB2fNQC9-oLxuD7LP0LQm-z75hsM6ynBXiSWkOH_AcAYwlHU_vyyuppy_UBw/exec";

const saveLeadToGoogleSheet = async (payload) => {
  if (!GOOGLE_SHEET_WEBHOOK_URL || GOOGLE_SHEET_WEBHOOK_URL.includes("YAHAN_APNA")) {
    return;
  }

  try {
    await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error("Google Sheet sync failed:", error);
  }
};
// Bilingual Translation Dictionary (English & Hindi)
const TRANSLATIONS = {
  en: {
    nav: {
      status: 'Status',
      legal: 'Legal'
    },
    hero: {
      pill: 'Official Escalation Desk • NPCI & RBI Ombudsman Guidelines',
      headline: 'Recover Stuck UPI Payments via Official Channels',
      subheadline:
        'Zero OTP or PIN required. Escalations filed via Bank Nodal Officers, NPCI & RBI Ombudsman',
      cta: 'UPI Refund Help',
      badges: [
        '100% Non-Custodial Process',
        'No Screen-Sharing Apps',
        'WhatsApp Case Desk in Minutes'
      ]
    },
    form: {
      stepTag: 'Step 1 of 2 • Official Case Intake',
      title: 'Submit Stuck UPI Transaction Details',
      closeLabel: 'Close form',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g., Rahul Sharma',
      mobileLabel: 'Mobile / WhatsApp Number',
      mobilePlaceholder: '98765 43210',
      mobileHint: 'Our escalation specialist will connect with you on this WhatsApp number.',
      problemLabel: 'Problem & 12-Digit UTR',
      problemBadge: 'Found in UPI app receipt',
      problemPlaceholder:
        'e.g., ₹4,500 debited from SBI via PhonePe on 28 Nov, stuck in processing. 12-Digit UTR: 433219847561',
      tierSectionLabel: 'Select Case Assistance Tier',
      tiers: [
        {
          id: 'basic',
          title: 'Basic Case',
          subtitle: 'Up to ₹2,000 stuck',
          price: 49,
          description: 'Standard Bank Nodal & NPCI escalation drafting + guided submission.',
          badge: 'Standard'
        },
        {
          id: 'priority',
          title: 'Priority Case',
          subtitle: 'Above ₹2,000 stuck',
          price: 99,
          description: 'Priority drafting, Bank Nodal + RBI Ombudsman escalation roadmap.',
          badge: 'Most Chosen'
        }
      ],
      payBtn: (price) => `Pay ₹${price}`,
      initializingBtn: 'Initializing Secure Checkout...',
      securityNote: 'Secured by Razorpay Standard Checkout • UPI, Cards & NetBanking supported',
      errors: {
        fullName: 'Please enter your full name as per bank records.',
        mobileNumber: 'Enter a valid 10-digit Indian mobile / WhatsApp number.',
        problemMin: 'Describe the issue and include your 12-digit UPI UTR number.',
        problemUtr: 'Please include the 12-digit UTR / Reference number from your UPI app.',
        paymentFailed: 'Payment could not be completed. Please try again.'
      },
      presets: {
        wrongTransfer: 'Wrong UPI Transfer Recall Request — 12-Digit UTR: ',
        bankFreeze: 'Bank Account Freeze / Lien Assistance — Disputed UTR: '
      }
    },
    success: {
      headline:
        "Payment Received! We'll meet in few minutes on your WhatsApp number. Please keep your payment screenshot ready!",
      bodyPrefix: 'Your',
      bodyMid: 'docket for',
      bodySuffix:
        'has been registered. Tap below to open WhatsApp directly with your pre-filled case summary.',
      applicant: 'Applicant',
      whatsappNumber: 'WhatsApp Number',
      utrReference: 'UTR Reference',
      utrFallback: 'Included in description',
      feePaid: 'Fee Paid',
      paidBadge: 'Paid',
      whatsappBtn: 'Open WhatsApp & Share Screenshot',
      fileAnother: 'File another UPI dispute case',
      whatsappPrefill: (data) =>
        [
          `Hi anysettle Team, I have completed my payment for UPI Refund Assistance.`,
          ``,
          `*Payment ID:* ${data.paymentId}`,
          `*Plan:* ${data.tier.title} (₹${data.tier.price})`,
          `*Name:* ${data.fullName}`,
          `*Mobile:* +91 ${data.mobileNumber}`,
          `*UTR / Issue:* ${data.problemAndUtr}`,
          ``,
          `I have my payment screenshot ready.`
        ].join('\n')
    },
    about: {
      tag: 'About anysettle',
      heading: 'Structured Escalation Without Compromising Your Security',
      intro:
        'Every day, thousands of genuine UPI transfers get stuck due to beneficiary bank downtime, NPCI timeout reversals, or uncredited merchant settlements. anysettle prepares compliant, evidence-backed escalation dockets so your dispute reaches the right regulatory desk fast.',
      cards: [
        {
          title: 'Zero Credentials Policy',
          body: 'We never request your UPI PIN, OTP, card CVV, or remote screen access. You remain in 100% control of your bank account at every step.'
        },
        {
          title: '3-Tier Regulatory Routing',
          body: "Structured escalations mapped to your Bank's Principal Nodal Officer, NPCI Dispute Redressal, and the RBI Integrated Ombudsman Scheme."
        },
        {
          title: '1-on-1 WhatsApp Guidance',
          body: 'No automated ticket blackholes. A dedicated specialist reviews your 12-digit UTR screenshot and delivers ready-to-file drafts on WhatsApp.'
        }
      ]
    },
    statusSection: {
      badge: 'Live Case Desk',
      heading: 'Already Submitted a Dispute? Track Your Case Status',
      subtext:
        'Enter your 12-digit UTR (optional) or connect directly with our verification desk on WhatsApp for real-time escalation updates.',
      inputPlaceholder: 'Optional: 12-Digit UTR',
      inputAria: '12-Digit UTR for Status Check',
      btn: 'Check Status on WhatsApp',
      whatsappQueryWithUtr: (utr) =>
        `Hi anysettle, I would like to check the status of my UPI dispute case.\n*UTR / Case ID:* ${utr}`,
      whatsappQueryEmpty: `Hi anysettle, I would like to check the status of my UPI dispute case.`
    },
    services: {
      tag: 'Specialized Assistance',
      heading: 'Other Services',
      items: [
        {
          key: 'wrongTransfer',
          title: 'Wrong UPI Transfer Help',
          body: 'Sent money to an unintended UPI ID or wrong mobile number? We assist in filing immediate NPCI Wrong-Credit Recall requests and remitter bank lien notices under RBI circulars.',
          note: 'Time-sensitive recall filing',
          cta: 'Request Assistance'
        },
        {
          key: 'bankFreeze',
          title: 'Bank Freeze Assistance',
          body: 'Account placed on debit freeze or lien due to a disputed P2P or cyber-layer transaction? Get structured representation letters, Nodal Officer escalation drafts, and NOC checklist guidance.',
          note: 'Lien & debit-freeze documentation',
          cta: 'Request Assistance'
        }
      ]
    },
    footer: {
      tagline:
        'Independent Indian UPI Dispute Documentation & Regulatory Escalation Assistance Platform.',
      links: {
        privacy: 'Privacy Policy',
        terms: 'Terms',
        disclaimer: 'Disclaimer'
      },
      copyright: (year) => `© ${year} anysettle India. All rights reserved.`,
      compliance: 'Non-custodial advisory service. Not affiliated with NPCI, RBI, or any bank.'
    },
    checkoutModal: {
      upiTitle: 'UPI / QR (Instant)',
      recommended: 'Recommended',
      upiDesc: 'Pay securely via GPay, PhonePe, Paytm, or BHIM UPI.',
      authorizeBtn: (price) => `Authorize & Pay ₹${price}`,
      sandboxNote: 'Razorpay Standard Checkout Integration • Sandbox Preview Mode'
    },
    modalClose: 'Close',
    legal: {
      privacy: {
        title: 'Privacy Policy',
        updated: 'Effective Date: November 2026',
        sections: [
          {
            heading: '1. Zero Sensitive Financial Credentials',
            body: 'anysettle strictly operates on a zero-credential policy. We never ask for, collect, store, or process your UPI PIN, OTPs, CVV, net-banking passwords, or debit/credit card numbers.'
          },
          {
            heading: '2. Information We Collect',
            body: 'To prepare your official grievance documentation, we only collect your Full Name, WhatsApp/Mobile Number, Transaction Reference Number (12-digit UTR), date/amount of dispute, and non-sensitive payment status screenshots shared voluntarily by you on WhatsApp.'
          },
          {
            heading: '3. Data Usage & Retention',
            body: 'Your information is used exclusively to draft your Bank Nodal Officer, NPCI, or RBI Integrated Ombudsman escalation templates and provide case status updates via WhatsApp. We do not sell, rent, or monetize user data to third-party marketers.'
          },
          {
            heading: '4. Payment Processing Security',
            body: 'Consultation fees (₹49 / ₹99) are processed securely via PCI-DSS compliant payment gateways (Razorpay). anysettle does not store your payment instrument details on its servers.'
          }
        ]
      },
      terms: {
        title: 'Terms of Service',
        updated: 'Effective Date: November 2026',
        sections: [
          {
            heading: '1. Scope of Assistance',
            body: 'anysettle provides structured documentation, escalation drafting, and procedural guidance to help Indian consumers file formal UPI payment complaints with their respective banks, NPCI, and the RBI Integrated Ombudsman Scheme.'
          },
          {
            heading: '2. No Guarantee of Settlement Timeline',
            body: 'While we ensure your complaint is formatted accurately and routed through official regulatory channels, actual fund reversal timelines depend solely on the remitter bank, beneficiary bank, NPCI settlement cycles, and RBI Ombudsman adjudication.'
          },
          {
            heading: '3. Consultation Fee Policy',
            body: 'The nominal fee of ₹49 (Basic Case) or ₹99 (Priority Case) covers dedicated case review, official escalation drafting, and 1-on-1 WhatsApp procedural guidance. Once the consultation and drafting session commences on WhatsApp, the service fee is non-refundable.'
          },
          {
            heading: '4. User Responsibility',
            body: 'You confirm that the 12-digit UTR and transaction details submitted belong to your legitimate transaction and that all information provided is accurate to the best of your knowledge.'
          }
        ]
      },
      disclaimer: {
        title: 'Regulatory & Institutional Disclaimer',
        updated: 'Important Notice',
        sections: [
          {
            heading: 'Independent Private Assistance Platform',
            body: 'anysettle is an independent consumer documentation and grievance-assistance platform. We are NOT affiliated, associated, authorized, endorsed by, or officially connected with the National Payments Corporation of India (NPCI), the Reserve Bank of India (RBI), BHIM, or any public/private sector bank.'
          },
          {
            heading: 'Official Channels Only',
            body: 'All disputes are filed strictly through official public grievance portals of your respective bank, NPCI Dispute Redressal Mechanism, and the RBI Integrated Ombudsman (CMS portal). anysettle never acts as a financial intermediary or holds customer funds.'
          },
          {
            heading: 'Fraud Protection Advisory',
            body: 'Official representatives of anysettle will NEVER ask you to share an OTP, enter your UPI PIN, install screen-sharing apps (such as AnyDesk or TeamViewer), or scan a QR code to "receive" a refund.'
          }
        ]
      }
    }
  },
  hi: {
    nav: {
      status: 'केस स्टेटस',
      legal: 'कानूनी जानकारी'
    },
    hero: {
      pill: 'आधिकारिक शिकायत डेस्क • NPCI और RBI लोकपाल दिशानिर्देश',
      headline: 'आधिकारिक माध्यमों से अटके हुए UPI पेमेंट वापस पाएं',
      subheadline:
        'कोई OTP या PIN आवश्यक नहीं। बैंक नोडल ऑफिसर, NPCI और RBI लोकपाल के माध्यम से शिकायत दर्ज की जाती है',
      cta: 'UPI रिफंड सहायता',
      badges: [
        '100% सुरक्षित प्रक्रिया (बिना PIN/OTP)',
        'कोई स्क्रीन-शेयरिंग ऐप नहीं',
        'कुछ ही मिनटों में WhatsApp सहायता'
      ]
    },
    form: {
      stepTag: 'चरण 1 / 2 • आधिकारिक केस विवरण',
      title: 'अटके हुए UPI ट्रांज़ैक्शन का विवरण दर्ज करें',
      closeLabel: 'फॉर्म बंद करें',
      fullNameLabel: 'पूरा नाम (Full Name)',
      fullNamePlaceholder: 'उदा., राहुल शर्मा',
      mobileLabel: 'मोबाइल / WhatsApp नंबर',
      mobilePlaceholder: '98765 43210',
      mobileHint: 'हमारे विशेषज्ञ इसी WhatsApp नंबर पर आपसे संपर्क करेंगे।',
      problemLabel: 'समस्या और 12-अंकों का UTR नंबर',
      problemBadge: 'UPI ऐप की रसीद में देखें',
      problemPlaceholder:
        'उदा., 28 नवंबर को SBI से PhonePe द्वारा ₹4,500 कट गए लेकिन प्रोसेसिंग में अटके हैं। 12-अंकों का UTR: 433219847561',
      tierSectionLabel: 'केस सहायता श्रेणी चुनें',
      tiers: [
        {
          id: 'basic',
          title: 'बेसिक केस (Basic Case)',
          subtitle: '₹2,000 तक अटका पेमेंट',
          price: 49,
          description: 'बैंक नोडल और NPCI शिकायत ड्राफ्टिंग + चरणबद्ध सबमिशन सहायता।',
          badge: 'स्टैंडर्ड'
        },
        {
          id: 'priority',
          title: 'प्रायोरिटी केस (Priority Case)',
          subtitle: '₹2,000 से अधिक अटका पेमेंट',
          price: 99,
          description: 'प्राथमिक ड्राफ्टिंग, बैंक नोडल + RBI लोकपाल एस्केलेशन रोडमैप।',
          badge: 'सबसे लोकप्रिय'
        }
      ],
      payBtn: (price) => `₹${price} भुगतान करें`,
      initializingBtn: 'सुरक्षित पेमेंट शुरू हो रहा है...',
      securityNote: 'Razorpay द्वारा सुरक्षित • UPI, कार्ड और नेटबैंकिंग उपलब्ध',
      errors: {
        fullName: 'कृपया बैंक रिकॉर्ड के अनुसार अपना पूरा नाम दर्ज करें।',
        mobileNumber: 'कृपया मान्य 10-अंकों का भारतीय मोबाइल / WhatsApp नंबर दर्ज करें।',
        problemMin: 'कृपया समस्या का विवरण और 12-अंकों का UPI UTR नंबर दर्ज करें।',
        problemUtr: 'कृपया अपने UPI ऐप की रसीद से 12-अंकों का UTR / रेफरेंस नंबर जरूर लिखें।',
        paymentFailed: 'भुगतान पूरा नहीं हो सका। कृपया पुनः प्रयास करें।'
      },
      presets: {
        wrongTransfer: 'गलत UPI ट्रांसफर रिकॉल अनुरोध — 12-अंकों का UTR: ',
        bankFreeze: 'बैंक खाता फ्रीज़ / लियन सहायता — विवादित UTR: '
      }
    },
    success: {
      headline:
        'पेमेंट प्राप्त हो गया है! हम कुछ ही मिनटों में आपके WhatsApp नंबर पर जुड़ेंगे। कृपया अपना पेमेंट स्क्रीनशॉट तैयार रखें!',
      bodyPrefix: 'आपका',
      bodyMid: 'दस्तावेज़ नंबर',
      bodySuffix:
        'पंजीकृत हो गया है। अपने केस विवरण के साथ सीधे WhatsApp खोलने के लिए नीचे टैप करें।',
      applicant: 'आवेदक',
      whatsappNumber: 'WhatsApp नंबर',
      utrReference: 'UTR रेफरेंस',
      utrFallback: 'विवरण में शामिल',
      feePaid: 'भुगतान शुल्क',
      paidBadge: 'सफल',
      whatsappBtn: 'WhatsApp खोलें और स्क्रीनशॉट भेजें',
      fileAnother: 'एक और UPI विवाद केस दर्ज करें',
      whatsappPrefill: (data) =>
        [
          `नमस्ते anysettle टीम, मैंने UPI रिफंड सहायता के लिए अपना भुगतान पूरा कर लिया है।`,
          ``,
          `*Payment ID:* ${data.paymentId}`,
          `*प्लान:* ${data.tier.title} (₹${data.tier.price})`,
          `*नाम:* ${data.fullName}`,
          `*मोबाइल:* +91 ${data.mobileNumber}`,
          `*UTR / समस्या:* ${data.problemAndUtr}`,
          ``,
          `मेरा पेमेंट स्क्रीनशॉट तैयार है।`
        ].join('\n')
    },
    about: {
      tag: 'anysettle के बारे में',
      heading: 'आपकी सुरक्षा से समझौता किए बिना आधिकारिक समाधान',
      intro:
        'हर दिन हजारों वास्तविक UPI ट्रांज़ैक्शन बैंक सर्वर डाउनटाइम, NPCI टाइमआउट या मर्चेंट सेटलमेंट के कारण अटक जाते हैं। anysettle प्रमाण-आधारित आधिकारिक शिकायत ड्राफ्ट तैयार करता है ताकि आपकी शिकायत सही नियामक डेस्क तक तेज़ी से पहुंचे।',
      cards: [
        {
          title: 'शून्य गोपनीय जानकारी नीति',
          body: 'हम कभी भी आपका UPI PIN, OTP, कार्ड CVV या स्क्रीन-शेयरिंग एक्सेस नहीं मांगते। हर कदम पर आपके बैंक खाते का 100% नियंत्रण आपके पास रहता है।'
        },
        {
          title: '3-स्तरीय आधिकारिक एस्केलेशन',
          body: 'आपके बैंक के प्रिंसिपल नोडल ऑफिसर, NPCI विवाद निवारण और RBI एकीकृत लोकपाल योजना के अनुरूप संरचित शिकायत प्रारूप।'
        },
        {
          title: '1-ऑन-1 WhatsApp मार्गदर्शन',
          body: 'कोई ऑटोमेटेड बॉट नहीं। एक समर्पित विशेषज्ञ आपके 12-अंकों के UTR स्क्रीनशॉट की समीक्षा करता है और WhatsApp पर तैयार ड्राफ्ट प्रदान करता है।'
        }
      ]
    },
    statusSection: {
      badge: 'लाइव केस डेस्क',
      heading: 'पहले से शिकायत दर्ज की है? अपने केस का स्टेटस देखें',
      subtext:
        'अपना 12-अंकों का UTR दर्ज करें (वैकल्पिक) या रीयल-टाइम अपडेट के लिए सीधे WhatsApp पर हमारी वेरिफिकेशन डेस्क से जुड़ें।',
      inputPlaceholder: 'वैकल्पिक: 12-अंकों का UTR',
      inputAria: 'स्टेटस जांचने के लिए 12-अंकों का UTR',
      btn: 'WhatsApp पर स्टेटस देखें',
      whatsappQueryWithUtr: (utr) =>
        `नमस्ते anysettle, मैं अपने UPI विवाद केस का स्टेटस जानना चाहता/चाहती हूँ।\n*UTR / केस ID:* ${utr}`,
      whatsappQueryEmpty: `नमस्ते anysettle, मैं अपने UPI विवाद केस का स्टेटस जानना चाहता/चाहती हूँ।`
    },
    services: {
      tag: 'विशेष सहायता सेवाएं',
      heading: 'अन्य सेवाएं',
      items: [
        {
          key: 'wrongTransfer',
          title: 'गलत UPI ट्रांसफर सहायता',
          body: 'अनजाने में किसी गलत UPI ID या मोबाइल नंबर पर पैसे भेज दिए? हम RBI परिपत्रों के तहत तत्काल NPCI रॉन्ग-क्रेडिट रिकॉल और बैंक लियन नोटिस दर्ज करने में सहायता करते हैं।',
          note: 'तत्काल रिकॉल फाइलिंग सहायता',
          cta: 'सहायता का अनुरोध करें'
        },
        {
          key: 'bankFreeze',
          title: 'बैंक अकाउंट फ्रीज़ सहायता',
          body: 'किसी विवादित P2P या साइबर-लेयर ट्रांज़ैक्शन के कारण बैंक खाते पर डेबिट फ्रीज़ या लियन लग गया है? नोडल ऑफिसर पत्र और NOC चेकलिस्ट मार्गदर्शन प्राप्त करें।',
          note: 'लियन और डेबिट-फ्रीज़ दस्तावेज़ीकरण',
          cta: 'सहायता का अनुरोध करें'
        }
      ]
    },
    footer: {
      tagline:
        'स्वतंत्र भारतीय UPI विवाद दस्तावेज़ीकरण और आधिकारिक शिकायत सहायता प्लेटफॉर्म।',
      links: {
        privacy: 'गोपनीयता नीति',
        terms: 'नियम एवं शर्तें',
        disclaimer: 'अस्वीकरण'
      },
      copyright: (year) => `© ${year} anysettle India. सर्वाधिकार सुरक्षित।`,
      compliance: 'यह एक स्वतंत्र सलाहकार सेवा है। NPCI, RBI या किसी भी बैंक से संबद्ध नहीं है।'
    },
    checkoutModal: {
      upiTitle: 'UPI / QR (तत्काल भुगतान)',
      recommended: 'अनुशंसित',
      upiDesc: 'GPay, PhonePe, Paytm या BHIM UPI से सुरक्षित भुगतान करें।',
      authorizeBtn: (price) => `₹${price} का भुगतान प्रमाणित करें`,
      sandboxNote: 'Razorpay स्टैंडर्ड चेकआउट इंटीग्रेशन • सैंडबॉक्स प्रीव्यू मोड'
    },
    modalClose: 'बंद करें',
    legal: {
      privacy: {
        title: 'गोपनीयता नीति (Privacy Policy)',
        updated: 'प्रभावी तिथि: नवंबर 2026',
        sections: [
          {
            heading: '1. संवेदनशील वित्तीय जानकारी की शून्य मांग',
            body: 'anysettle सख्ती से जीरो-क्रेडेंशियल नीति का पालन करता है। हम कभी भी आपका UPI PIN, OTP, CVV, नेट-बैंकिंग पासवर्ड या डेबिट/क्रेडिट कार्ड नंबर नहीं मांगते और न ही संग्रहीत करते हैं।'
          },
          {
            heading: '2. हम कौन सी जानकारी एकत्र करते हैं',
            body: 'आपका आधिकारिक शिकायत दस्तावेज़ तैयार करने के लिए हम केवल आपका पूरा नाम, WhatsApp/मोबाइल नंबर, 12-अंकों का UTR नंबर, विवाद की राशि/तिथि और WhatsApp पर आपके द्वारा स्वेच्छा से साझा किए गए पेमेंट स्टेटस स्क्रीनशॉट एकत्र करते हैं।'
          },
          {
            heading: '3. डेटा उपयोग और सुरक्षा',
            body: 'आपकी जानकारी का उपयोग विशेष रूप से बैंक नोडल ऑफिसर, NPCI या RBI एकीकृत लोकपाल शिकायत टेम्पलेट तैयार करने और WhatsApp पर केस अपडेट देने के लिए किया जाता है। हम किसी तीसरे पक्ष को डेटा नहीं बेचते।'
          },
          {
            heading: '4. भुगतान सुरक्षा',
            body: 'परामर्श शुल्क (₹49 / ₹99) PCI-DSS प्रमाणित पेमेंट गेटवे (Razorpay) के माध्यम से सुरक्षित रूप से प्रोसेस किया जाता है।'
          }
        ]
      },
      terms: {
        title: 'नियम एवं शर्तें (Terms of Service)',
        updated: 'प्रभावी तिथि: नवंबर 2026',
        sections: [
          {
            heading: '1. सहायता का दायरा',
            body: 'anysettle भारतीय उपभोक्ताओं को उनके संबंधित बैंकों, NPCI और RBI एकीकृत लोकपाल योजना के समक्ष औपचारिक UPI भुगतान शिकायत दर्ज करने के लिए संरचित दस्तावेज़ीकरण और प्रक्रियात्मक मार्गदर्शन प्रदान करता है।'
          },
          {
            heading: '2. निपटान समयसीमा की कोई गारंटी नहीं',
            body: 'यद्यपि हम सुनिश्चित करते हैं कि आपकी शिकायत सटीक रूप से तैयार हो और आधिकारिक माध्यमों से भेजी जाए, वास्तविक धन वापसी की समयसीमा पूरी तरह से प्रेषक बैंक, प्राप्तकर्ता बैंक, NPCI और RBI लोकपाल के निर्णय पर निर्भर करती है।'
          },
          {
            heading: '3. परामर्श शुल्क नीति',
            body: '₹49 (बेसिक केस) या ₹99 (प्रायोरिटी केस) का नाममात्र शुल्क केस समीक्षा, आधिकारिक ड्राफ्टिंग और 1-ऑन-1 WhatsApp मार्गदर्शन के लिए है। WhatsApp पर सत्र शुरू होने के बाद यह शुल्क वापसी योग्य नहीं है।'
          },
          {
            heading: '4. उपयोगकर्ता की जिम्मेदारी',
            body: 'आप पुष्टि करते हैं कि दर्ज किया गया 12-अंकों का UTR और ट्रांज़ैक्शन विवरण आपके वैध लेनदेन से संबंधित है और दी गई सभी जानकारी सत्य है।'
          }
        ]
      },
      disclaimer: {
        title: 'नियामक एवं संस्थागत अस्वीकरण (Disclaimer)',
        updated: 'महत्वपूर्ण सूचना',
        sections: [
          {
            heading: 'स्वतंत्र निजी सहायता प्लेटफॉर्म',
            body: 'anysettle एक स्वतंत्र उपभोक्ता दस्तावेज़ीकरण और शिकायत-सहायता प्लेटफॉर्म है। हम भारतीय राष्ट्रीय भुगतान निगम (NPCI), भारतीय रिज़र्व बैंक (RBI), BHIM या किसी भी सरकारी/निजी बैंक से संबद्ध या अधिकृत नहीं हैं।'
          },
          {
            heading: 'केवल आधिकारिक माध्यम',
            body: 'सभी विवाद केवल आपके संबंधित बैंक के आधिकारिक शिकायत पोर्टल, NPCI विवाद निवारण तंत्र और RBI एकीकृत लोकपाल (CMS पोर्टल) के माध्यम से दर्ज किए जाते हैं। anysettle कभी भी ग्राहक का धन अपने पास नहीं रखता।'
          },
          {
            heading: 'धोखाधड़ी से बचाव की सलाह',
            body: 'anysettle के प्रतिनिधि कभी भी आपसे OTP साझा करने, UPI PIN दर्ज करने, स्क्रीन-शेयरिंग ऐप (जैसे AnyDesk या TeamViewer) इंस्टॉल करने या रिफंड पाने के लिए QR कोड स्कैन करने के लिए नहीं कहेंगे।'
          }
        ]
      }
    }
  }
};

export default function App() {
  // Language State ('en' | 'hi')
  const [lang, setLang] = useState('en');

  // UI & Navigation State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeLegalModal, setActiveLegalModal] = useState(null); // 'privacy' | 'terms' | 'disclaimer' | null
  const [statusUtrInput, setStatusUtrInput] = useState('');

  // Form State
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [problemAndUtr, setProblemAndUtr] = useState('');
  const [selectedTierId, setSelectedTierId] = useState('basic');
  const [formErrors, setFormErrors] = useState({});

  // Payment & Checkout State
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [showDemoCheckoutModal, setShowDemoCheckoutModal] = useState(false);
  const [paymentSuccessData, setPaymentSuccessData] = useState(null);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  const formSectionRef = useRef(null);

  const t = TRANSLATIONS[lang];
  const currentTiers = t.form.tiers;
  const selectedTier = currentTiers.find((tier) => tier.id === selectedTierId) || currentTiers[0];

  // Load Inter & Noto Sans Devanagari Google Fonts + Razorpay Checkout Script
  useEffect(() => {
    if (!document.getElementById('anysettle-bilingual-fonts')) {
      const link = document.createElement('link');
      link.id = 'anysettle-bilingual-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }

    if (window.Razorpay) {
      setRazorpayLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => setRazorpayLoaded(true);
    script.onerror = () => setRazorpayLoaded(false);
    document.body.appendChild(script);
  }, []);

  // Update document language attribute and page title
  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
    document.title =
      lang === 'hi'
        ? 'anysettle — आधिकारिक UPI विवाद और रिफंड सहायता'
        : 'anysettle — Official UPI Dispute & Refund Assistance';
  }, [lang]);

  // Open form smoothly and scroll into view
  const handleOpenRefundForm = (presetProblem = '') => {
    if (presetProblem) {
      setProblemAndUtr(presetProblem);
    }
    setIsFormOpen(true);
    setTimeout(() => {
      formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Form Validation
  const validateForm = () => {
    const errors = {};
    const trimmedName = fullName.trim();
    const cleanPhone = mobileNumber.replace(/\D/g, '');
    const trimmedProblem = problemAndUtr.trim();

    if (!trimmedName || trimmedName.length < 2) {
      errors.fullName = 'fullName';
    }

    const validIndianMobile =
      (cleanPhone.length === 10 && /^[6-9]\d{9}$/.test(cleanPhone)) ||
      (cleanPhone.length === 12 &&
        cleanPhone.startsWith('91') &&
        /^[6-9]\d{9}$/.test(cleanPhone.slice(2)));

    if (!validIndianMobile) {
      errors.mobileNumber = 'mobileNumber';
    }

    if (!trimmedProblem || trimmedProblem.length < 12) {
      errors.problemAndUtr = 'problemMin';
    } else if (!/\d{12}/.test(trimmedProblem)) {
      errors.problemAndUtr = 'problemUtr';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Extract 12-digit UTR if present
  const extractUtr = (text) => {
    const match = text.match(/\b\d{12}\b/);
    return match ? match[0] : null;
  };

  // Complete Payment Handler (Called by Live Razorpay or Simulated Gateway)
  const completePaymentSuccess = (paymentId) => {
    const extractedUtr = extractUtr(problemAndUtr);
    const cleanPhone = mobileNumber.replace(/\D/g, '').slice(-10);
saveLeadToGoogleSheet({
  fullName: fullName,
  mobile: mobileNumber,
  problemAndUtr: problemAndUtr,
  caseTier: selectedTierId,
  amount: selectedAmount,
  paymentStatus: "paid",
  razorpayPaymentId: paymentId,
});
    setPaymentSuccessData({
      paymentId: paymentId || `pay_${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
      fullName: fullName.trim(),
      mobileNumber: cleanPhone,
      problemAndUtr: problemAndUtr.trim(),
      utr: extractedUtr,
      tierId: selectedTier.id,
      price: selectedTier.price,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    });
    setIsProcessingPayment(false);
    setShowDemoCheckoutModal(false);
  };

  // Trigger Razorpay Standard Checkout
  const handleInitiatePayment = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsProcessingPayment(true);
    const cleanPhone = mobileNumber.replace(/\D/g, '').slice(-10);
saveLeadToGoogleSheet({
      fullName: fullName.trim(),
      mobile: cleanPhone,
      problemAndUtr: problemAndUtr.trim(),
      caseTier: selectedTier.title,
      amount: selectedTier.price,
      paymentStatus: 'pending',
      razorpayPaymentId: '',
    });
    if (RAZORPAY_KEY_ID && window.Razorpay) {
      try {
        const options = {
          key: RAZORPAY_KEY_ID,
          amount: selectedTier.price * 100,
          currency: 'INR',
          name: 'anysettle',
          description: `${selectedTier.title} (${selectedTier.subtitle})`,
          handler: function (response) {
            completePaymentSuccess(response.razorpay_payment_id);
          },
          prefill: {
            name: fullName.trim(),
            contact: `+91${cleanPhone}`
          },
          notes: {
            tier: selectedTier.title,
            utr_details: problemAndUtr.trim().slice(0, 200),
            language: lang
          },
          theme: {
            color: '#0F172A'
          },
          modal: {
            ondismiss: function () {
              setIsProcessingPayment(false);
            }
          }
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function () {
          setIsProcessingPayment(false);
          setFormErrors((prev) => ({
            ...prev,
            general: 'paymentFailed'
          }));
        });
        rzp.open();
      } catch (err) {
        setIsProcessingPayment(false);
        setShowDemoCheckoutModal(true);
      }
    } else {
      setTimeout(() => {
        setIsProcessingPayment(false);
        setShowDemoCheckoutModal(true);
      }, 350);
    }
  };

  // Build Direct WhatsApp Deep Link for Post-Payment Confirmation
  const getConfirmationWhatsAppUrl = () => {
    if (!paymentSuccessData) return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}`;
    const localizedTier =
      currentTiers.find((item) => item.id === paymentSuccessData.tierId) || currentTiers[0];
    const message = t.success.whatsappPrefill({
      ...paymentSuccessData,
      tier: localizedTier
    });
    return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  // Build WhatsApp Deep Link for Case Status
  const getStatusWhatsAppUrl = () => {
    const cleanUtr = statusUtrInput.trim();
    const message = cleanUtr
      ? t.statusSection.whatsappQueryWithUtr(cleanUtr)
      : t.statusSection.whatsappQueryEmpty;
    return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const successTierDisplay = paymentSuccessData
    ? currentTiers.find((item) => item.id === paymentSuccessData.tierId) || currentTiers[0]
    : null;

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-blue-600 selection:text-white"
      style={{
        fontFamily:
          "'Inter', 'Noto Sans Devanagari', -apple-system, BlinkMacSystemFont, sans-serif"
      }}
    >
      {/* 1. MINIMAL STICKY NAVBAR */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Brand Logo on Left */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0F172A] flex items-center justify-center text-white shadow-xs group-hover:bg-blue-700 transition-colors">
              <ShieldCheck className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A]">
              any<span className="text-blue-600">settle</span>
            </span>
          </a>

          {/* Right Side: Pill-Style Language Switcher ('EN | हिंदी') + 'Status' & 'Legal' Links */}
          <nav className="flex items-center gap-3 sm:gap-6" aria-label="Primary Navigation">
            {/* Sleek Pill-Style Language Switcher */}
            <div
              className="inline-flex items-center p-0.5 rounded-full bg-slate-100 border border-[#E2E8F0]"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                EN
              </button>
              <span className="text-slate-300 text-xs select-none px-0.5" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={() => setLang('hi')}
                aria-pressed={lang === 'hi'}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  lang === 'hi'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                हिंदी
              </button>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('case-status')}
              className="text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors py-2 cursor-pointer whitespace-nowrap"
            >
              {t.nav.status}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('legal-footer')}
              className="text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors py-2 cursor-pointer whitespace-nowrap"
            >
              {t.nav.legal}
            </button>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* 2. HERO SECTION */}
        <section className="relative bg-white border-b border-[#E2E8F0]">
          {/* Subtle architectural grid background */}
          <div
            className="absolute inset-0 opacity-[0.035] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, #0F172A 1px, transparent 1px), linear-gradient(to bottom, #0F172A 1px, transparent 1px)',
              backgroundSize: '36px 36px'
            }}
          />

          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-14 sm:pt-20 sm:pb-20 text-center">
            {/* Institutional Trust Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-[#E2E8F0] text-xs font-medium text-slate-700 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span>{t.hero.pill}</span>
            </div>

            {/* Crisp Headline */}
            <h1
              className={`font-bold tracking-tight text-[#0F172A] mb-5 ${
                lang === 'hi'
                  ? 'text-2xl sm:text-4xl leading-[1.28]'
                  : 'text-3xl sm:text-5xl leading-[1.15]'
              }`}
            >
              {t.hero.headline}
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8">
              {t.hero.subheadline}
            </p>

            {/* Primary CTA Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleOpenRefundForm()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 active:scale-[0.99] text-white font-semibold text-base shadow-sm transition-all cursor-pointer"
              >
                <span>{t.hero.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Security Micro-Badges */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                {t.hero.badges[0]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                {t.hero.badges[1]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                {t.hero.badges[2]}
              </span>
            </div>
          </div>
        </section>

        {/* 3 & 4. INTERACTIVE INLINE FORM & RAZORPAY CHECKOUT / SUCCESS STATE */}
        <section
          ref={formSectionRef}
          className={`transition-all duration-300 ease-out overflow-hidden ${
            isFormOpen
              ? 'max-h-[1800px] opacity-100 py-8 sm:py-12 border-b border-[#E2E8F0] bg-[#F8FAFC]'
              : 'max-h-0 opacity-0 py-0'
          }`}
          aria-hidden={!isFormOpen}
        >
          <div className="max-w-xl mx-auto px-4 sm:px-6">
            {/* 4. SUCCESS STATE CONFIRMATION CARD */}
            {paymentSuccessData ? (
              <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-6 sm:p-8 shadow-sm transition-all">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    Ref: {paymentSuccessData.paymentId}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-emerald-950 leading-snug mb-3">
                  {t.success.headline}
                </h2>

                <p className="text-sm text-emerald-800 mb-6 leading-relaxed">
                  {t.success.bodyPrefix}{' '}
                  <span className="font-semibold">{successTierDisplay?.title}</span>{' '}
                  {t.success.bodyMid}{' '}
                  <span className="font-semibold">+91 {paymentSuccessData.mobileNumber}</span>{' '}
                  {t.success.bodySuffix}
                </p>

                {/* Case Receipt Summary Box */}
                <div className="bg-white/90 border border-emerald-200/80 rounded-xl p-4 mb-6 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">{t.success.applicant}</span>
                    <span className="font-semibold text-[#0F172A] text-right">
                      {paymentSuccessData.fullName}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">{t.success.whatsappNumber}</span>
                    <span className="font-semibold text-[#0F172A]">
                      +91 {paymentSuccessData.mobileNumber}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">{t.success.utrReference}</span>
                    <span className="font-mono font-semibold text-[#0F172A]">
                      {paymentSuccessData.utr || t.success.utrFallback}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 pt-2 border-t border-slate-100">
                    <span className="text-slate-500">{t.success.feePaid}</span>
                    <span className="font-bold text-emerald-700">
                      ₹{paymentSuccessData.price} ({t.success.paidBadge})
                    </span>
                  </div>
                </div>

                {/* Direct WhatsApp Button */}
                <a
                  href={getConfirmationWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base shadow-sm transition-colors"
                >
                  <MessageSquare className="w-5 h-5 shrink-0" />
                  <span>{t.success.whatsappBtn}</span>
                  <ExternalLink className="w-4 h-4 opacity-80 shrink-0" />
                </a>

                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentSuccessData(null);
                      setFullName('');
                      setMobileNumber('');
                      setProblemAndUtr('');
                      setFormErrors({});
                    }}
                    className="text-xs font-medium text-emerald-800 hover:text-emerald-950 underline underline-offset-4 cursor-pointer"
                  >
                    {t.success.fileAnother}
                  </button>
                </div>
              </div>
            ) : (
              /* 3. INTERACTIVE INLINE DISPUTE FORM */
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#E2E8F0]">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      {t.form.stepTag}
                    </span>
                    <h2 className="text-xl font-bold text-[#0F172A] mt-1">{t.form.title}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    aria-label={t.form.closeLabel}
                    className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleInitiatePayment} noValidate className="space-y-5">
                  {/* Input 1: Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      {t.form.fullNameLabel}
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (formErrors.fullName) setFormErrors({ ...formErrors, fullName: null });
                      }}
                      placeholder={t.form.fullNamePlaceholder}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F172A] placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 transition-all ${
                        formErrors.fullName
                          ? 'border-red-400 focus:ring-red-500/20'
                          : 'border-[#E2E8F0] focus:border-blue-600 focus:ring-blue-600/15'
                      }`}
                    />
                    {formErrors.fullName && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.form.errors[formErrors.fullName]}</span>
                      </p>
                    )}
                  </div>

                  {/* Input 2: Mobile / WhatsApp Number */}
                  <div>
                    <label
                      htmlFor="mobileNumber"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      {t.form.mobileLabel}
                    </label>
                    <div className="relative flex items-center">
                      <span className="inline-flex items-center px-3.5 py-3 rounded-l-xl border border-r-0 border-[#E2E8F0] bg-slate-50 text-sm font-medium text-slate-600 select-none">
                        +91
                      </span>
                      <input
                        id="mobileNumber"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={mobileNumber}
                        onChange={(e) => {
                          const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                          setMobileNumber(digitsOnly);
                          if (formErrors.mobileNumber)
                            setFormErrors({ ...formErrors, mobileNumber: null });
                        }}
                        placeholder={t.form.mobilePlaceholder}
                        className={`w-full px-4 py-3 rounded-r-xl border text-sm text-[#0F172A] placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 transition-all ${
                          formErrors.mobileNumber
                            ? 'border-red-400 focus:ring-red-500/20'
                            : 'border-[#E2E8F0] focus:border-blue-600 focus:ring-blue-600/15'
                        }`}
                      />
                    </div>
                    {formErrors.mobileNumber ? (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.form.errors[formErrors.mobileNumber]}</span>
                      </p>
                    ) : (
                      <p className="mt-1.5 text-xs text-slate-500">{t.form.mobileHint}</p>
                    )}
                  </div>

                  {/* Input 3: Problem & 12-Digit UTR */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="problemAndUtr"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        {t.form.problemLabel}
                      </label>
                      <span className="text-[11px] font-medium text-slate-500 shrink-0">
                        {t.form.problemBadge}
                      </span>
                    </div>
                    <textarea
                      id="problemAndUtr"
                      rows={3}
                      value={problemAndUtr}
                      onChange={(e) => {
                        setProblemAndUtr(e.target.value);
                        if (formErrors.problemAndUtr)
                          setFormErrors({ ...formErrors, problemAndUtr: null });
                      }}
                      placeholder={t.form.problemPlaceholder}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F172A] placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 transition-all resize-none ${
                        formErrors.problemAndUtr
                          ? 'border-red-400 focus:ring-red-500/20'
                          : 'border-[#E2E8F0] focus:border-blue-600 focus:ring-blue-600/15'
                      }`}
                    />
                    {formErrors.problemAndUtr && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.form.errors[formErrors.problemAndUtr]}</span>
                      </p>
                    )}
                  </div>

                  {/* Selectable SaaS-Style Radio Tier Cards */}
                  <div>
                    <span className="block text-sm font-semibold text-[#0F172A] mb-2.5">
                      {t.form.tierSectionLabel}
                    </span>
                    <div
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                      role="radiogroup"
                      aria-label={t.form.tierSectionLabel}
                    >
                      {currentTiers.map((tier) => {
                        const isSelected = selectedTierId === tier.id;
                        return (
                          <label
                            key={tier.id}
                            onClick={() => setSelectedTierId(tier.id)}
                            className={`relative flex flex-col justify-between p-4 rounded-xl border cursor-pointer transition-all select-none ${
                              isSelected
                                ? 'border-blue-600 bg-blue-50/40 ring-2 ring-blue-600/15'
                                : 'border-[#E2E8F0] bg-white hover:border-slate-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name="caseTier"
                              value={tier.id}
                              checked={isSelected}
                              onChange={() => setSelectedTierId(tier.id)}
                              className="sr-only"
                            />
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <span
                                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                                    isSelected
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {tier.badge}
                                </span>
                                {/* Custom Radio Circle */}
                                <span
                                  className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                                    isSelected
                                      ? 'border-blue-600 bg-blue-600'
                                      : 'border-slate-300 bg-white'
                                  }`}
                                >
                                  {isSelected && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                  )}
                                </span>
                              </div>

                              <div className="font-bold text-sm text-[#0F172A]">
                                {tier.title} ({tier.subtitle}) — ₹{tier.price}
                              </div>
                              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                                {tier.description}
                              </p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {formErrors.general && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{t.form.errors[formErrors.general]}</span>
                    </div>
                  )}

                  {/* Full-Width Pay Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isProcessingPayment}
                      className="w-full py-3.5 px-6 rounded-xl bg-[#0F172A] hover:bg-slate-800 disabled:opacity-60 text-white font-semibold text-base shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isProcessingPayment ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>{t.form.initializingBtn}</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4 text-emerald-400" />
                          <span>{t.form.payBtn(selectedTier.price)}</span>
                        </>
                      )}
                    </button>
                    <p className="text-center text-[11px] text-slate-500 mt-2.5 flex items-center justify-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{t.form.securityNote}</span>
                    </p>
                  </div>
                </form>
              </div>
            )}
          </div>
        </section>

        {/* 5. BELOW-THE-FOLD SECTIONS */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-14 sm:space-y-20">
          {/* SECTION A: ABOUT US TRUST SECTION */}
          <section id="about-us" aria-labelledby="about-heading">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-10">
              <div className="max-w-2xl mb-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  {t.about.tag}
                </span>
                <h2
                  id="about-heading"
                  className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1.5 tracking-tight"
                >
                  {t.about.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                  {t.about.intro}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center text-blue-600 mb-3.5">
                    <Lock className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-semibold text-base text-[#0F172A] mb-1.5">
                    {t.about.cards[0].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {t.about.cards[0].body}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center text-blue-600 mb-3.5">
                    <Landmark className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-semibold text-base text-[#0F172A] mb-1.5">
                    {t.about.cards[1].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {t.about.cards[1].body}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center text-emerald-600 mb-3.5">
                    <FileText className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-semibold text-base text-[#0F172A] mb-1.5">
                    {t.about.cards[2].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {t.about.cards[2].body}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION B: CASE STATUS CARD */}
          <section id="case-status" aria-labelledby="status-heading" className="scroll-mt-24">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md mb-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t.statusSection.badge}</span>
                </div>
                <h2 id="status-heading" className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                  {t.statusSection.heading}
                </h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {t.statusSection.subtext}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={12}
                  value={statusUtrInput}
                  onChange={(e) => setStatusUtrInput(e.target.value.replace(/\D/g, '').slice(0, 12))}
                  placeholder={t.statusSection.inputPlaceholder}
                  aria-label={t.statusSection.inputAria}
                  className="px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 sm:w-52"
                />
                <a
                  href={getStatusWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-xs transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>{t.statusSection.btn}</span>
                </a>
              </div>
            </div>
          </section>

          {/* SECTION C: OTHER SERVICES 2-CARD GRID */}
          <section id="other-services" aria-labelledby="services-heading">
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                {t.services.tag}
              </span>
              <h2
                id="services-heading"
                className="text-2xl font-bold text-[#0F172A] mt-1 tracking-tight"
              >
                {t.services.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Service Card 1: Wrong UPI Transfer Help */}
              <div className="bg-white border border-[#E2E8F0] hover:border-slate-300 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-4">
                    <ArrowLeftRight className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                    {t.services.items[0].title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {t.services.items[0].body}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">
                    {t.services.items[0].note}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenRefundForm(t.form.presets.wrongTransfer)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer shrink-0"
                  >
                    <span>{t.services.items[0].cta}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Service Card 2: Bank Freeze Assistance */}
              <div className="bg-white border border-[#E2E8F0] hover:border-slate-300 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-[#0F172A] flex items-center justify-center mb-4">
                    <Ban className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                    {t.services.items[1].title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {t.services.items[1].body}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">
                    {t.services.items[1].note}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenRefundForm(t.form.presets.bankFreeze)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer shrink-0"
                  >
                    <span>{t.services.items[1].cta}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* MINIMAL INSTITUTIONAL FOOTER WITH LEGAL MODALS */}
      <footer id="legal-footer" className="bg-white border-t border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-[#E2E8F0]">
            {/* Brand Identity */}
            <div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-[#0F172A] flex items-center justify-center text-white">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-lg font-bold tracking-tight text-[#0F172A]">
                  any<span className="text-blue-600">settle</span>
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2 max-w-md leading-relaxed">
                {t.footer.tagline}
              </p>
            </div>

            {/* Legal Modal Triggers */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-7">
              <button
                type="button"
                onClick={() => setActiveLegalModal('privacy')}
                className="text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                {t.footer.links.privacy}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalModal('terms')}
                className="text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                {t.footer.links.terms}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalModal('disclaimer')}
                className="text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                {t.footer.links.disclaimer}
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
            <p>{t.footer.copyright(new Date().getFullYear())}</p>
            <p className="text-slate-400">{t.footer.compliance}</p>
          </div>
        </div>
      </footer>

      {/* LEGAL DOCUMENTATION MODAL */}
      {activeLegalModal && t.legal[activeLegalModal] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          onClick={() => setActiveLegalModal(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div
            className="bg-white border border-[#E2E8F0] rounded-2xl max-w-lg w-full max-h-[85vh] flex flex-col shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between bg-slate-50/70">
              <div>
                <h3 id="legal-modal-title" className="text-lg font-bold text-[#0F172A]">
                  {t.legal[activeLegalModal].title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t.legal[activeLegalModal].updated}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLegalModal(null)}
                aria-label={t.modalClose}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-600 leading-relaxed">
              {t.legal[activeLegalModal].sections.map((sec, idx) => (
                <div key={idx}>
                  <h4 className="font-semibold text-[#0F172A] mb-1">{sec.heading}</h4>
                  <p>{sec.body}</p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 border-t border-[#E2E8F0] bg-slate-50 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveLegalModal(null)}
                className="px-5 py-2 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.modalClose}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RAZORPAY CHECKOUT SIMULATION MODAL (Used when live Razorpay Key ID is not configured) */}
      {showDemoCheckoutModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rzp-modal-title"
        >
          <div className="bg-white border border-[#E2E8F0] rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl">
            {/* Razorpay-style Navy Header */}
            <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                  as
                </div>
                <div>
                  <h3 id="rzp-modal-title" className="font-bold text-sm leading-tight">
                    anysettle
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {selectedTier.title} • {selectedTier.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowDemoCheckoutModal(false)}
                aria-label={t.modalClose}
                className="text-slate-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Amount & Applicant Bar */}
            <div className="px-5 py-3 bg-slate-50 border-b border-[#E2E8F0] flex items-center justify-between text-xs">
              <span className="text-slate-600">
                +91 {mobileNumber.replace(/\D/g, '').slice(-10)}
              </span>
              <span className="font-bold text-base text-[#0F172A]">₹{selectedTier.price}.00</span>
            </div>

            {/* Simulated UPI / Payment Options */}
            <div className="p-5 space-y-4">
              <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/50">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-blue-900">{t.checkoutModal.upiTitle}</span>
                  <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-blue-100 text-blue-700">
                    {t.checkoutModal.recommended}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{t.checkoutModal.upiDesc}</p>
              </div>

              <button
                type="button"
                onClick={() =>
                  completePaymentSuccess(
                    `pay_RZP${Math.floor(100000000 + Math.random() * 900000000)}`
                  )
                }
                className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t.checkoutModal.authorizeBtn(selectedTier.price)}</span>
              </button>

              <p className="text-[11px] text-center text-slate-400">
                {t.checkoutModal.sandboxNote}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}