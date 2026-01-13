export const EventDescription = ({ description }: { description: string }) => (
  <p
    className="html-p space-y-4 pt-12 text-lg lg:text-xl font-light leading-6"
    dangerouslySetInnerHTML={{ __html: description }}
  />
);
