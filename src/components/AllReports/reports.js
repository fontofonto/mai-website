import digitalEconomy2024Thumbnail from "@/images/all-reports/thumbnail-digital-economy-2024.png"
import asiaAmericasRideHailingThumbnail from "@/images/all-reports/thumbnail-asia-americas-ride-hailing.gif"
import asiaFoodDeliveryThumbnail from "@/images/all-reports/thumbnail-asia-food-delivery.gif"
import middleEastOnlineDeliveryThumbnail from "@/images/annual-report/middle-east-online-delivery/MAI_AnnualReport_2024_MiddleEast_Preview.gif"

export const FOOD_DELIVERY = "Food Delivery"
export const RIDE_HAILING = "Ride-hailing"
export const E_COMMERCE = "E-commerce"

export const CATEGORIES = [FOOD_DELIVERY, RIDE_HAILING, E_COMMERCE]

const reports = [
  {
    id: "digital-economy-annual-report-2024",
    title: "The 2024 Digital Economy Annual Report",
    thumbnail: digitalEconomy2024Thumbnail,
    categories: [FOOD_DELIVERY, RIDE_HAILING, E_COMMERCE],
  },
  {
    id: "middle-east-online-delivery-report",
    title: "2020-2024 Middle East Online Delivery Report: Food + Grocery",
    thumbnail: middleEastOnlineDeliveryThumbnail,
    categories: [FOOD_DELIVERY],
  },
  {
    id: "asia-americas-ride-hailing-report",
    title: "2019-2023 Asia & Americas Ride-Hailing Report",
    thumbnail: asiaAmericasRideHailingThumbnail,
    categories: [RIDE_HAILING],
  },
  {
    id: "asia-food-delivery-report",
    title: "2019-2022 Asia Food Delivery Report",
    thumbnail: asiaFoodDeliveryThumbnail,
    categories: [FOOD_DELIVERY],
  },
]

export default reports
