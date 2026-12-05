import { Link } from "react-router-dom";
import LegalPage from "@/components/ui/LegalPage";

const EMAIL = "slythz@outlook.com";

const Terms = () => (
  <LegalPage
    title="Terms of Use"
    updated="3 December 2026"
    intro="By using the SlythZ Labs website you agree to these terms. If you do not agree, please do not use the site."
    sections={[
      {
        title: "About this site",
        body: (
          <p>
            This website provides general information about SlythZ Labs and its services. Nothing on
            it is a binding offer. Any engagement with us is governed by a separate written
            agreement.
          </p>
        ),
      },
      {
        title: "Acceptable use",
        body: (
          <p>
            You agree not to misuse the site: no attempts to gain unauthorised access, disrupt or
            overload it, send spam or malicious content through its forms, or scrape it in a way
            that harms its operation.
          </p>
        ),
      },
      {
        title: "Information you send us",
        body: (
          <p>
            Please make sure the details you submit through our forms are accurate and that you are
            entitled to share them (including any link to a CV). How we handle them is described in
            our{" "}
            <Link className="underline underline-offset-2" to="/privacy">
              Privacy Policy
            </Link>
            .
          </p>
        ),
      },
      {
        title: "Intellectual property",
        body: (
          <p>
            The site&apos;s content, design, logos and trademarks belong to SlythZ Labs or its
            licensors. You may not copy or reuse them without our written permission.
          </p>
        ),
      },
      {
        title: "Disclaimer and liability",
        body: (
          <p>
            The site is provided &ldquo;as is&rdquo;. We work to keep the information accurate and
            the site available, but we do not guarantee either. To the extent permitted by law,
            SlythZ Labs is not liable for losses arising from your use of the site.
          </p>
        ),
      },
      {
        title: "Changes and contact",
        body: (
          <p>
            We may update these terms and will change the date above when we do. Questions? Email{" "}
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

export default Terms;
