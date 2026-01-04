import { useSuspenseQuery } from "@tanstack/react-query";
import { getAboutFundItems } from "../api";
import { useLocalized } from "@/shared/lib/i18n/useLocalized";

export const useAboutFundItems = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['about-fund-items'],
    queryFn: getAboutFundItems
  })
  const { tField } = useLocalized();

  return { aboutFundItems: data, tField }
};
