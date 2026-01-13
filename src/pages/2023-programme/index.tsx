import type { NextPage } from "next";
import { ListEvents } from "../../components/ListEvents";

const Events: NextPage = () => {
  return <ListEvents year={2023} />;
};

export default Events;
