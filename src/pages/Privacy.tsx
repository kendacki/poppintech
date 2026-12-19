import { useReducedMotion, motion } from 'framer-motion'
import { fade, group, lineUp, pick, view } from '../motion'
import { Shell } from '../components/Shell'

const sections = [
  {
    title: 'Information Collection and Use',
    body: [
      'When you place an order or request a quotation, we may ask for details that identify you, such as your name, email address, phone number, organisation name, and what you want us to source. You may also attach a list or picture of the items you need.',
      'We use this information to reply to you, prepare a clear quotation, process your order, arrange delivery, and improve how we serve buyers across Nigeria. We do not sell your personal information.',
    ],
  },
  {
    title: 'Log Data',
    body: [
      'Like many websites, we may receive technical data your browser sends when you visit Poppintech. This can include your IP address, browser type, the pages you open, the time and date of your visit, and how long you stay on a page.',
      'We use this information only to understand how the site is used, keep it working, and protect it from misuse.',
    ],
  },
  {
    title: 'Cookies',
    body: [
      'Cookies are small files stored on your device. We may use cookies or similar tools so the site loads correctly and so we can remember basic preferences.',
      'You can accept or refuse cookies in your browser settings. If you refuse cookies, some parts of the site may not work as expected.',
    ],
  },
  {
    title: 'Service Providers',
    body: [
      'We use trusted third-party services to run the website and to deliver order messages to our team (for example, form delivery and hosting). These providers only receive the information needed to perform their work for us.',
      'They are not allowed to use your personal information for their own purposes or to disclose it except as required to provide their service to Poppintech or as required by law.',
    ],
  },
  {
    title: 'How we protect your information',
    body: [
      'We take reasonable steps to keep the details you send with a request tied to that request, so we can quote and deliver without sharing them more widely than needed.',
      'No method of transmission over the internet is completely secure. We work to protect your information, but we cannot guarantee absolute security.',
    ],
  },
  {
    title: 'Links to Other Sites',
    body: [
      'Our site may contain links to other websites that we do not operate. If you click a third-party link, you will be directed to that site. We strongly advise you to review the privacy policy of every site you visit.',
      'We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party sites or services.',
    ],
  },
  {
    title: 'Retention and deletion',
    body: [
      'We keep order and quotation details for as long as needed to complete your request, support delivery, and meet basic business or legal records needs.',
      'If you want personal information related to a request deleted, email procurement@poppintechs.com and we will handle it as soon as reasonably possible, unless we must keep it for a lawful reason.',
    ],
  },
  {
    title: 'Changes to this Privacy Policy',
    body: [
      'We may update this Privacy Policy from time to time. Changes will be posted on this page. You are advised to review this page periodically. Changes are effective when they are posted here.',
    ],
  },
  {
    title: 'Contact Us',
    body: [
      'If you have questions about this Privacy Policy, contact us at procurement@poppintechs.com.',
    ],
  },
]

export function Privacy() {
  const reduce = useReducedMotion()

  return (
    <Shell>
      <main className="subpage privacy-page">
        <motion.div
          className="container privacy-wrap"
          variants={group(reduce, 0.08)}
          initial="hidden"
          animate="show"
        >
          <motion.header className="privacy-hero" variants={pick(reduce, lineUp)}>
            <h1 className="title">Privacy Policy</h1>
            <p className="privacy-lead">
              Poppintech operates the Poppintech procurement website. This page explains our policies on the collection, use, and disclosure of personal information when you use our service.
            </p>
            <p className="privacy-lead">
              By using the service, you agree to the collection and use of information in accordance with this policy. The details you send stay with your request so we can quote and deliver. We do not sell them.
            </p>
          </motion.header>

          <div className="privacy-sections">
            {sections.map((section) => (
              <motion.section
                key={section.title}
                className="privacy-block"
                variants={pick(reduce, fade)}
                initial="hidden"
                whileInView="show"
                viewport={view}
              >
                <h2>{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </motion.section>
            ))}
          </div>
        </motion.div>
      </main>
    </Shell>
  )
}
