import { get } from "lodash";
class VarHelper {
  stringToColour = (name: string) => {
    if (name) {
      var hash = 0;
      for (var i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
      }
      var colour = '#';
      for (var i = 0; i < 3; i++) {
        var value = (hash >> (i * 8)) & 0xff;
        colour += ('00' + value.toString(16)).substr(-2);
      }
      return colour;
    }
    return '';
  };
  formatMoney = (amount: string | number) => {
    const _amount = Number(amount || 0);
    if (Number.isNaN(_amount)) return `£${amount || "0.0"}`;
    return `£${Number(amount || 0).toFixed(1)}`
  };

  groupPromptsByCategory = (data: any[], categories: {
    id: string;
    name: string;
    nameVN: string;
    number: string;
    orderNumber: string;
    slug: string;
  }[]): any[] => {
    const map = new Map<string, any[]>();

    const sortedCategories = categories.sort((a, b) => Number(a.orderNumber) - Number(b.orderNumber));

    for (const category of sortedCategories) {
      const cateSlug = category.slug;
      map.set(cateSlug, data.filter((item) => item.category === cateSlug));
    }

    return Array.from(map, ([cate, prompts]) => ({
      cate,
      prompts,
      ...categories.find((item) => item.slug === cate),
    }));
  };

  formatPhoneNumber = (phoneNumber: string): string => {
    const cleaned = phoneNumber.replace(/\D/g, '');
    if (cleaned.startsWith('0')) {
      return '84' + cleaned.slice(1);
    } else {
      return '84' + cleaned;
    }
  }
}

export default new VarHelper;
