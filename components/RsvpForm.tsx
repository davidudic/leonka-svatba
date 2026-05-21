const defaultEmbedUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSe1Znj01CZ71A7HgU7pcY3p0JkfruBSraBBDkxJ2iCYlPSOyg/viewform?embedded=true";

const embedUrl = process.env.NEXT_PUBLIC_RSVP_FORM_EMBED_URL?.trim() || defaultEmbedUrl;
const formAction = process.env.NEXT_PUBLIC_RSVP_FORM_ACTION?.trim();
const nameEntry = process.env.NEXT_PUBLIC_RSVP_NAME_ENTRY?.trim();
const attendEntry = process.env.NEXT_PUBLIC_RSVP_ATTEND_ENTRY?.trim();
const toastEntry = process.env.NEXT_PUBLIC_RSVP_TOAST_ENTRY?.trim();

const toastOptions = ["Prosecco", "Nealko", "Alko", "Rychlý špunty"];

function fieldName(entry: string | undefined, fallback: string) {
  return entry || fallback;
}

export function RsvpForm() {
  if (embedUrl) {
    return (
      <div className="embeddedForm">
        <iframe
          title="RSVP formulář"
          src={embedUrl}
          height="1040"
          loading="lazy"
        >
          RSVP formulář
        </iframe>
      </div>
    );
  }

  const isConnected = Boolean(formAction && nameEntry && attendEntry && toastEntry);

  return (
    <form
      className="rsvpForm"
      action={isConnected ? formAction : undefined}
      method="POST"
      target={isConnected ? "_blank" : undefined}
      aria-label="Potvrzení účasti na hostině"
    >
      <label className="field">
        <span>Jméno</span>
        <input
          name={fieldName(nameEntry, "name")}
          placeholder="Vaše jméno"
          required
          type="text"
        />
      </label>

      <fieldset className="choiceSet">
        <legend>Účast na hostině</legend>
        <label>
          <input
            name={fieldName(attendEntry, "attending")}
            required
            type="radio"
            value="Ano"
          />
          <span>Dorazím</span>
        </label>
        <label>
          <input
            name={fieldName(attendEntry, "attending")}
            required
            type="radio"
            value="Ne"
          />
          <span>Nedorazím</span>
        </label>
      </fieldset>

      <fieldset className="choiceSet toastSet">
        <legend>Přípitek</legend>
        {toastOptions.map((option) => (
          <label key={option}>
            <input
              name={fieldName(toastEntry, "toast")}
              required
              type="radio"
              value={option}
            />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>

      <button className="primaryButton" disabled={!isConnected} type="submit">
        Odeslat RSVP
      </button>

      {!isConnected ? (
        <p className="formState">Formulář čeká na propojení s Google Forms.</p>
      ) : null}
    </form>
  );
}
