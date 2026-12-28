/* ==========================================================================
   MNM Tech Inc. — Minimal, Reliable Client Script
   High Performance • Secure • Accessible
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initWorkflowSelector();
  initContactForm();
});

/* Mobile Menu Toggle */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      // Update aria-expanded for accessibility
      const expanded = navMenu.classList.contains('open');
      toggleBtn.setAttribute('aria-expanded', String(expanded));
      toggleBtn.setAttribute('aria-label', expanded ? 'Close menu' : 'Open menu');
    });

    // Close mobile menu when a nav link is clicked
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', 'Open menu');
      });
    });
  }
}

/* Interactive Architecture Workflow Tabs */
const WORKFLOWS = {
  rag: {
    step1: {
      title: 'Private Document & Data Ingestion',
      desc: 'Proprietary PDFs, databases, and operational logs are parsed, embedded, and indexed with zero external data exposure.'
    },
    step2: {
      title: 'Hybrid Vector & Keyword Search',
      desc: 'Combines semantic vector embeddings with dense BM25 indexing for sub-50ms factual retrieval without hallucinations.'
    },
    step3: {
      title: 'Strict Schema Validation & API Output',
      desc: 'Responses are enforced with deterministic type-safe JSON schemas before triggering downstream business tools.'
    }
  },
  agent: {
    step1: {
      title: 'Trigger Event & Intent Classification',
      desc: 'Webhook or customer inquiry received from Zendesk/Stripe. Classifies intent and determines required internal tools.'
    },
    step2: {
      title: 'Tool Execution & Database Operations',
      desc: 'Agent executes read/write SQL queries, applies credit adjustments, or updates CRM records via audited API calls.'
    },
    step3: {
      title: 'Cryptographic Audit Trail & Notification',
      desc: 'Actions are verified against enterprise compliance limits and logged to an immutable audit ledger for human review.'
    }
  },
  pipeline: {
    step1: {
      title: 'Continuous ETL & Data Normalization',
      desc: 'Streaming events from Kafka or Postgres are cleaned, anonymized (PII scrubbed), and formatted for model consumption.'
    },
    step2: {
      title: 'Dedicated Vector & Feature Store Sync',
      desc: 'Embeddings are updated in real-time within your private cluster (Qdrant / pgvector) with zero downtime.'
    },
    step3: {
      title: 'High-Throughput Low-Latency Serving',
      desc: 'Served via vLLM inference instances running inside your AWS or GCP VPC with auto-scaling GPU nodes.'
    }
  }
};

function initWorkflowSelector() {
  const buttons = document.querySelectorAll('.sidebar-item');
  const step1Title = document.getElementById('step1-title');
  const step1Desc = document.getElementById('step1-desc');
  const step2Title = document.getElementById('step2-title');
  const step2Desc = document.getElementById('step2-desc');
  const step3Title = document.getElementById('step3-title');
  const step3Desc = document.getElementById('step3-desc');

  if (!buttons.length || !step1Title) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const flowKey = btn.getAttribute('data-flow');
      const data = WORKFLOWS[flowKey];
      if (!data) return;

      step1Title.textContent = data.step1.title;
      step1Desc.textContent = data.step1.desc;
      step2Title.textContent = data.step2.title;
      step2Desc.textContent = data.step2.desc;
      step3Title.textContent = data.step3.title;
      step3Desc.textContent = data.step3.desc;
    });
  });
}

/* Contact Form — Secure Submission Handler */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const successBox = document.getElementById('form-success');

  if (!form || !successBox) return;

  // Only add fallback logic if no valid action URL is set
  // (i.e. the placeholder Formspree endpoint wasn't replaced)
  function isPlaceholder(action) {
    return !action || action.includes('your-form-id');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('#submit-btn');
    const originalBtnText = submitBtn.textContent;

    // Validate required fields before proceeding
    const requiredFields = form.querySelectorAll('[required]');
    let allFilled = true;
    requiredFields.forEach((field) => {
      if (!field.value.trim()) {
        field.style.borderColor = '#ef4444';
        allFilled = false;
      } else {
        field.style.borderColor = '';
      }
    });

    if (!allFilled) return;

    // Set loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const formData = new FormData(form);
      const action = form.getAttribute('action');

      if (isPlaceholder(action)) {
        /* Fallback: Open mailto link with form data */
        const name = formData.get('name') || '';
        const email = formData.get('email') || '';
        const company = formData.get('company') || '';
        const domainList = formData.get('domain_list') || 'N/A';
        const serviceInterest = formData.get('service_interest') || 'Not specified';
        const timeline = formData.get('timeline') || 'Not specified';
        const message = formData.get('message') || '';

        const subject = encodeURIComponent(`Consultation Request from ${name}`);
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nDomain(s): ${domainList}\nArea of Interest: ${serviceInterest}\nTimeline: ${timeline}\n\nProject Details:\n${message}`
        );

        // Show success message, then open mail client
        submitBtn.textContent = 'Ready!';
        await new Promise((resolve) => setTimeout(resolve, 600));

        successBox.style.display = 'block';
        successBox.innerHTML = `<strong>Thank you, ${escapeHtml(name)}!</strong><br>` +
          `Your inquiry has been prepared. Opening your email client to send it to us.`;

        // Open the user's mailto link (they just hit "Send" in their own client)
        window.location.href = `mailto:contact@mnmtechinc.com?subject=${subject}&body=Hello,${encodeURIComponent('%0A%0A')}${body}`;
      } else {
        /* Real submission to Formspree or similar endpoint */
        const response = await fetch(action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          form.reset();
          successBox.style.display = 'block';
          successBox.innerHTML = `<strong>Message sent successfully!</strong><br>` +
            `We'll reach back out within one business day.`;
        } else {
          throw new Error('Submission failed');
        }
      }
    } catch (err) {
      // On any error, fall back to mailto
      submitBtn.textContent = 'Retry';
      successBox.style.display = 'block';
      successBox.innerHTML = `<strong>Something went wrong.</strong><br>` +
        `Please email us directly at <a href="mailto:contact@mnmtechinc.com" style="color:#10b981">contact@mnmtechinc.com</a>.`;

      // Retry button re-submits via mailto
      submitBtn.onclick = () => {
        window.location.href = `mailto:contact@mnmtechinc.com?subject=Consultation%20Request&body=Please fill in your details below.`;
      };
    } finally {
      if (!isPlaceholder(form.getAttribute('action'))) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  });
}

/* Utility: Escape HTML to prevent XSS */
function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}
