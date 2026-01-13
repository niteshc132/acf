import type { NextPage } from "next";
import { ListEvents } from "../../components/ListEvents";

const Events: NextPage = () => {
  return <ListEvents year={2022} />;
};

export default Events;

