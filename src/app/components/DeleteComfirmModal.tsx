import React from "react";

export const DeleteComfirmModal = ({
  setIsOpenDeleteItemsModal,
  deleteItems,
}: {
  setIsOpenDeleteItemsModal: (isOpen: boolean) => void;
  deleteItems: () => void;
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white p-6 rounded-md">
        <p>選択したエリアにあるアイテムを全て削除しますか？</p>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setIsOpenDeleteItemsModal(false)}
          >
            キャンセル
          </button>
          <button
            type="button"
            onClick={deleteItems}
            className="bg-red-500 text-white px-3 py-2 rounded-md"
          >
            削除
          </button>
        </div>
      </div>
    </div>
  );
};
