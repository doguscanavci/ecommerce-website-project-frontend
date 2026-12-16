// URL parçaları için ortak yardımcılar (ProductCard, Header, ShopPage).

export const slugify = (text: string) => {
  return text
    .toLowerCase()
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
};

export const genderToSlug = (gender: string) => gender === 'k' ? 'kadin' : 'erkek';
