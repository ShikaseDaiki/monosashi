type AxisOption = {
  id: string;
  name: string;
  isPositive: boolean;
};

type Room = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

type Domain = {
  id: string;
  name: string;
  verticalAxisOptionId: string;
  horizontalAxisOptionId: string;
  verticalAxisOption: AxisOption;
  horizontalAxisOption: AxisOption;
  items: Item[];
  createdAt: string;
  updatedAt: string;
};

type Item = {
  id: string;
  name: string;
  domainId: string;
  itemCategory: ItemCategory;
  room: Room | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

type ItemEditValues = {
  name: string;
  itemCategoryId: string;
  roomId: string | null;
  domainId: string;
};

type ItemCategory = {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
};

type ItemPageParams = {
  params: Promise<{ id: string }>;
};
