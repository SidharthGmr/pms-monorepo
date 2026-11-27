import { z } from "zod";
import { ContactMessageStatusEnum } from "../enum/contact-message-status.enum";
import {
  emailField,
  personNameField,
  phoneField,
  requiredString,
} from "./fields";

/**
 * Flat field schema, shared by the web form and the API.
 *
 * Forms get this one: react-hook-form hands the resolver flat values, so a `body`
 * wrapped schema can never match and the form silently refuses to submit.
 * The API gets the wrapped exports below, because `validate()` parses
 * `{ body, query, params }`. Same rules either way - one source of truth.
 *
 * Rules come from `./fields` so a name, an email or a phone number is judged the same here
 * as on sign-up and on a supplier: the phone is normalised to ten digits rather than stored
 * however it was typed, and the length caps that the column needs stay chained on top.
 */
export const contactMessageFields = z.object({
  name: personNameField(),
  email: emailField().max(254, "Email must be 254 characters or fewer"),
  phone: phoneField(),
  subject: requiredString("A subject is required", 150),
  message: requiredString("A message is required", 500).min(
    10,
    "Tell us a little more - at least 10 characters",
  ),
});

export const ContactMessageValidator = z.object({
  body: contactMessageFields,
});

/** The admin moves a message between NEW, READ and RESOLVED; nothing else is writable. */
export const updateContactMessageStatusValidator = z.object({
  body: z.object({
    status: z.nativeEnum(ContactMessageStatusEnum),
  }),
});
