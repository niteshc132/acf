export interface SanityPostContentChild {
  marks: string[];
  text: string;
  _key: string;
  _type: string;
}

export interface SanityPostContentProp {
  children: SanityPostContentChild[];
  markDefs: MarkDef[];
  style: string;
  _key: string;
  _type: string;
  asset?: {
    _ref: string;
    _type: string;
  };
  listItem?: string;
  resource_type?: string;
  url?: string;
  public_id?: string;
  width?: number;
  height?: number;
}

export interface SanityPostProp {
  author: {
    _ref: string;
    _type: string;
    name: string;
  };
  content: SanityPostContentProp[];
  coverImage?: {
    asset: {
      _ref: string;
      _type: string;
    };
  };
  slug?: {
    current: string;
    _type: string;
  };
  title: string;
  _createdAt: string;
  _id: string;
  _rev: string;
  _type: string;
  _updatedAt: string;
  date: string;
}

export interface MarkDef {
  _type: string;
  href: string;
  _key: string;
}
