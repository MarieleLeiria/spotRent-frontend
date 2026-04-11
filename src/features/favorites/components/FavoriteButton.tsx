type FavoriteButtonProps = {
  isActive?: boolean;
  onClick?: () => void;
  label?: string;
};

export function FavoriteButton({
  isActive = false,
  onClick,
  label,
}: FavoriteButtonProps) {
  return (
    <button
      className={`favorite-button ${isActive ? "is-active" : ""}`}
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      aria-label={
        label ??
        (isActive ? "Remover dos favoritos" : "Adicionar aos favoritos")
      }
    >
      {isActive ? "♥" : "♡"}
    </button>
  );
}
