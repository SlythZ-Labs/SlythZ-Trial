import LegalPage from "@/components/ui/LegalPage";

const EMAIL = "slythz@outlook.com";

const Privacy = () => (
  <LegalPage
    title="Privacy Policy"
    updated="3 December 2026"
    intro="This policy explains what personal information SlythZ Labs collects through this website, why we collect it, and the choices you have."
    sections={[
      {
        title: "What we collect",
        body: (
          <>
            <p>
              <strong>Contact form:</strong> your name, email address, optional phone number and
              company, the service you are interested in, and your message.
            </p>
            <p>
              <strong>Job applications:</strong> your name, email address, phone number, the role
              you apply for, the link to your CV, an optional LinkedIn link and an optional cover
              letter. We only see your CV if you share the link with us.
            </p>
            <p>
              <strong>Newsletter:</strong> your email address.
            </p>
            <p>
              <strong>Chat assistant:</strong> if you use the chat window, the messages you type are
              emailed to our team when you close it.
            </p>
            <p>
              <strong>Usage data:</strong> we use Google Analytics for Firebase to understand how the
              site is used (pages visited, device and browser type, approximate location). This
              data is aggregated and is not used to identify you personally.
            </p>
            <p>
              <strong>On your device:</strong> we store your light/dark theme choice in your
              browser&apos;s local storage. We do not use advertising cookies.
            </p>
          </>
        ),
      },
      {
        title: "How we use it",
        body: (
          <p>
            To reply to your enquiries, to review job applications, to send the newsletter you asked
            for, and to keep the site secure and improve it. We do not sell your personal
            information.
          </p>
        ),
      },
      {
        title: "Where it is stored and who can see it",
        body: (
          <p>
            Form submissions are not kept in a database on this site. They are sent by email, through
            the FormSubmit service, to authorised SlythZ Labs staff. FormSubmit handles the message
            while delivering it, and our email providers store it afterwards.
          </p>
        ),
      },
      {
        title: "How long we keep it",
        body: (
          <p>
            Enquiries and newsletter sign-ups are kept for as long as needed to respond and to
            maintain our relationship with you. Job applications are kept for up to 12 months after
            the role is filled unless you ask us to delete them sooner.
          </p>
        ),
      },
      {
        title: "Your choices",
        body: (
          <p>
            You can ask us to access, correct or delete your personal information, or unsubscribe
            from the newsletter, at any time by emailing{" "}
            <a className="underline underline-offset-2" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            .
          </p>
        ),
      },
      {
        title: "Third-party links",
        body: (
          <p>
            Our site links to services such as LinkedIn and GitHub. We are not responsible for the
            privacy practices of other websites.
          </p>
        ),
      },
      {
        title: "Changes and contact",
        body: (
          <p>
            We may update this policy and will change the date above when we do. Questions? Email{" "}
            <a className="underline underline-offset-2" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            .
          </p>
        ),
      },
    ]}
  />
);

export default Privacy;
