export default async function Item({ item }: { item: Item }) {
  return (
    <div className="flex justify-center">
      <span key={item.id}>{item.name}</span>
    </div>
  );
}
