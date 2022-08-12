import { AuthResponseData } from "../../reserve/auth/auth.service"
import { DealsAvailability } from "../models/Availability.model"
import { BarReservedSeats } from "../models/BarSeatsInfo.model"
import { CitiesListing } from "../models/CitiesListing.model"
import { Details } from "../models/Details.model"
import { DetailsType } from "../models/DetailsType.model"
import { BarSeatsNameEnum, DetailTypeEnum, MenuEnum, NotificationTypeEnum, StoreTypeIdEnum, SubscriptionEnum, UserEnum } from "../models/enums.model"
import { Faq } from "../models/Faq.model"
import { FeaturedEvents } from "../models/FeaturedEvents.model"
import { FloorPlanInfo } from "../models/FloorPlanInfo.model"
import { ListingStore } from "../models/ListingStore.model"
import { ListingStores } from "../models/listingStores.model"
import { Music } from "../models/Music.model"
import { Notifications } from "../models/Notifications.model"
import { PointsConfiguration, PointsConfigurationAdmin } from "../models/PointsOffers.model"
import { RecentReservations } from "../models/RecentReservations.model"
import { RecentSearch } from "../models/recentSearch.model"
import { Reservation } from "../models/Reservation.model"
import { ManualReservations, Reservations } from "../models/Reservations.model"
import { ReviewReservationResp, ReviewResp } from "../models/Review.model"
import { AdminListingStore } from "../models/AdminListingStore.model"
import { BANNER, BANNER_RAKADIKA, EVENT_PHOTO, IMAGE_1, IMAGE_2, IMAGE_3, IMAGE_4, LOGO_IMAGE, SVGTEST } from "./images.service"
import { Group } from "../models/Group.model"
import { ScheduleAdmin } from "../models/ScheduleAdmin.model"
import { DayTimes } from "../models/DayTimes.model"


export let ADMIN_LISTING_STORES: AdminListingStore[] = [
  {
    id: 1,
    email: 'mylos@mylos.gr',
    storeName: 'Mylos',
    image: "https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c",
    tin: '28048831075',
    type: UserEnum.STORE_USER,
    subscription: SubscriptionEnum.BASIC,
    address: {
      address: 'Kwsta Varnali 65',
      city: 'Petroupoli',
      postalCode: '13256',
      coordinates: {
        lat: 38.04132,
        lon: 23.688266
      }
    },
    storeType: StoreTypeIdEnum.CLUBS,
    brandName: 'Mylos Ανωνύμη Εταιρεια',
    createDate: new Date("2021-05-20"),
    locked: false,
    online: true,
    storeOpen: true,
    info: {
      about: 'Το Mylos club υπάρχει εδω και 15 χρόνια. \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
      terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
      cellPhone: {
        dialCode: '+30',
        internationalNumber: "+30 697 066 5991",
        countryCode: 'GR',
        nationalNumber: "697 066 5991",
        number: "6970665991",
        e164Number: "+306970665991"
      },
      facebook: 'https://www.facebook.com/MYLOS-173618299411072',
      instagram: 'https://www.instagram.com/mylos_petroupoli/',
      phone: ['2104903456', '2109485302', '2119458305'],
    }
  },
  {
    id: 2,
    email: 'jojowithboth@jojowithboth.gr',
    storeName: 'Jojo with both',
    image: "https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c",
    tin: '28048831075',
    type: UserEnum.STORE_USER,
    subscription: SubscriptionEnum.BASIC,
    address: {
      address: 'Kwsta Varnali 65',
      city: 'Petroupoli',
      postalCode: '13256',
      coordinates: {
        lat: 38.04132,
        lon: 23.688266
      }
    },
    storeType: StoreTypeIdEnum.CLUBS,
    brandName: 'Jojo with both Ανωνύμη Εταιρεια',
    createDate: new Date("2021-04-20"),
    locked: false,
    online: false,
    storeOpen: false,
    info: {
      about: 'Το Jojo with both υπάρχει εδω και 15 χρόνια. \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
      terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
      cellPhone: {
        dialCode: '+30',
        internationalNumber: "+30 697 066 5991",
        countryCode: 'GR',
        nationalNumber: "697 066 5991",
        number: "6970665991",
        e164Number: "+306970665991"
      },
      facebook: 'https://www.facebook.com/MYLOS-173618299411072',
      instagram: 'https://www.instagram.com/mylos_petroupoli/',
      phone: ['2104903456', '2109485302', '2119458305'],
    }
  },
  {
    id: 3,
    email: 'ilisiapedia@ilisiapedia.gr',
    storeName: 'Ηλύσια Πεδία',
    image: "https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c",
    tin: '28048831075',
    type: UserEnum.STORE_USER,
    subscription: SubscriptionEnum.BASIC,
    address: {
          address: 'Kwsta Varnali 65',
          city: 'Petroupoli',
          postalCode: '13256',
          coordinates: {
            lat: 38.04132,
            lon: 23.688266
          }
    },
    storeType: StoreTypeIdEnum.RAKADIKA,
    brandName: 'Ηλύσια Πεδία Ανωνύμη Εταιρεια',
    createDate: new Date("2021-03-20"),
    locked: false,
    online: true,
    storeOpen: true,
    info: {
      about: 'Το Ηλύσια Πεδία υπάρχει εδω και 15 χρόνια. \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
      terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
      cellPhone: {
        dialCode: '+30',
        internationalNumber: "+30 697 066 5991",
        countryCode: 'GR',
        nationalNumber: "697 066 5991",
        number: "6970665991",
        e164Number: "+306970665991"
      },
      facebook: 'https://www.facebook.com/MYLOS-173618299411072',
      instagram: 'https://www.instagram.com/mylos_petroupoli/',
      phone: ['2104903456', '2109485302', '2119458305'],
    }
  },
  {
    id: 4,
    email: 'voodoolivestage@voodoolivestage.gr',
    storeName: 'Voodoo Live stage',
    image: "https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c",
    tin: '28048831075',
    type: UserEnum.STORE_USER,
    subscription: SubscriptionEnum.BASIC,
    address: {
          address: 'Kwsta Varnali 65',
          city: 'Petroupoli',
          postalCode: '13256',
          coordinates: {
            lat: 38.04132,
            lon: 23.688266
          }
    },
    storeType: StoreTypeIdEnum.LIVESTAGES,
    brandName: 'Voodoo Live stage Ανωνύμη Εταιρεια',
    createDate: new Date("2021-02-20"),
    locked: false,
    online: true,
    storeOpen: true,
    info: {
      about: 'Το Voodoo Live stage υπάρχει εδω και 15 χρόνια. \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
      terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
      cellPhone: {
        dialCode: '+30',
        internationalNumber: "+30 697 066 5991",
        countryCode: 'GR',
        nationalNumber: "697 066 5991",
        number: "6970665991",
        e164Number: "+306970665991"
      },
      facebook: 'https://www.facebook.com/MYLOS-173618299411072',
      instagram: 'https://www.instagram.com/mylos_petroupoli/',
      phone: ['2104903456', '2109485302', '2119458305'],
    }
  },
  {
    id: 5,
    email: 'alhimistis@alhimistis.gr',
    storeName: 'Αλχημιστής',
    image: "https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c",
    tin: '28048831075',
    type: UserEnum.STORE_USER,
    subscription: SubscriptionEnum.BASIC,
    address: {
          address: 'Kwsta Varnali 65',
          city: 'Petroupoli',
          postalCode: '13256',
          coordinates: {
            lat: 38.04132,
            lon: 23.688266
          }
    },
    storeType: StoreTypeIdEnum.BARS,
    brandName: 'Αλχημιστής Ανωνύμη Εταιρεια',
    createDate: new Date("2021-01-20"),
    locked: true,
    online: true,
    storeOpen: true,
    info: {
      about: 'Ο Αλχημιστής υπάρχει εδω και 15 χρόνια. \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
      terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
      cellPhone: {
        dialCode: '+30',
        internationalNumber: "+30 697 066 5991",
        countryCode: 'GR',
        nationalNumber: "697 066 5991",
        number: "6970665991",
        e164Number: "+306970665991"
      },
      facebook: 'https://www.facebook.com/MYLOS-173618299411072',
      instagram: 'https://www.instagram.com/mylos_petroupoli/',
      phone: ['2104903456', '2109485302', '2119458305'],
    }
  },
]

export let STORE_USERS: AuthResponseData[] = [
  {
    id: 1,
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38',
    email: 'mylos@mylos.gr',
    storeName: 'Mylos',
    phone: '+306970564560',
    image: "https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c",
    tin: '28048831075',
    type: UserEnum.STORE_USER,
    rememberMe: true,
    subscription: SubscriptionEnum.BASIC,
    address: {
          address: 'Kwsta Varnali 65',
          city: 'Petroupoli',
          postalCode: '13256',
          coordinates: {
            lat: 38.04132,
            lon: 23.688266
          }
    },
    storeType: StoreTypeIdEnum.CLUBS,
    brandName: 'Mylos Ανωνύμη Εταιρεια'
  },
  {
    id: 2,
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38',
    email: 'jojowithboth@jojowithboth.gr',
    storeName: 'Jojo with both',
    phone: '+306970564560',
    image: "https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c",
    tin: '28048831075',
    type: UserEnum.STORE_USER,
    rememberMe: true,
    subscription: SubscriptionEnum.BASIC,
    address: {
          address: 'Kwsta Varnali 65',
          city: 'Petroupoli',
          postalCode: '13256',
          coordinates: {
            lat: 38.04132,
            lon: 23.688266
          }
    },
    storeType: StoreTypeIdEnum.CLUBS,
    brandName: 'Jojo with both Ανωνύμη Εταιρεια'
  },
  {
    id: 3,
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38',
    email: 'ilisiapedia@ilisiapedia.gr',
    storeName: 'Ηλύσια Πεδία',
    phone: '+306970564560',
    image: "https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c",
    tin: '28048831075',
    type: UserEnum.STORE_USER,
    rememberMe: true,
    subscription: SubscriptionEnum.BASIC,
    address: {
          address: 'Kwsta Varnali 65',
          city: 'Petroupoli',
          postalCode: '13256',
          coordinates: {
            lat: 38.04132,
            lon: 23.688266
          }
    },
    storeType: StoreTypeIdEnum.RAKADIKA,
    brandName: 'Ηλύσια Πεδία Ανωνύμη Εταιρεια'
  },
  {
    id: 4,
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38',
    email: 'voodoolivestage@voodoolivestage.gr',
    storeName: 'Voodoo Live stage',
    phone: '+306970564560',
    image: "https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c",
    tin: '28048831075',
    type: UserEnum.STORE_USER,
    rememberMe: true,
    subscription: SubscriptionEnum.BASIC,
    address: {
          address: 'Kwsta Varnali 65',
          city: 'Petroupoli',
          postalCode: '13256',
          coordinates: {
            lat: 38.04132,
            lon: 23.688266
          }
    },
    storeType: StoreTypeIdEnum.LIVESTAGES,
    brandName: 'Voodoo Live stage Ανωνύμη Εταιρεια'
  },
  {
    id: 5,
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6InNpbXBsZSIsImVtYWlsIjoic2ltcGxlQGdtYWlsLmNvbSIsInJvbGUiOiJzaW1wbGVVc2VyIiwiZ3JvdXBzaWQiOiIwIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvc2lkIjoiOCIsIm5iZiI6MTYzMjE1NjgxMSwiZXhwIjoxNjMyMjAwMDExLCJpYXQiOjE2MzIxNTY4MTF9.8POGutTvbJ7aeOTQM3qFdRHOBakeuXksPoDwXqAlr38',
    email: 'alhimistis@alhimistis.gr',
    storeName: 'Αλχημιστής',
    phone: '+306970564560',
    image: "https://lh3.googleusercontent.com/a-/AOh14GjoFaD6gV8pXrjjBOebTu71XOXManpnysgN2Mck=s96-c",
    tin: '28048831075',
    type: UserEnum.STORE_USER,
    rememberMe: true,
    subscription: SubscriptionEnum.BASIC,
    address: {
          address: 'Kwsta Varnali 65',
          city: 'Petroupoli',
          postalCode: '13256',
          coordinates: {
            lat: 38.04132,
            lon: 23.688266
          }
    },
    storeType: StoreTypeIdEnum.BARS,
    brandName: 'Αλχημιστής Ανωνύμη Εταιρεια'
  },
]

export let ValidReservations: Reservation = {
    id: 1,
    comment: 'Mia wraia vradia',
    storeId: 1,
    couponcode:  '123f45',
    dealId: 0,
    discount: null,
    fullname: 'Epameinondas Theodoropoulos',
    people: 0,
    phone: {
          dialCode: '+30',
          internationalNumber: '+306970564560',
          isoCode: 'gr',
          nationalNumber: '6970564560'
    },
    pointsburned: null,
    price: 0,
    bottles: 0,
    wishDate: new Date(),
    liveStagesInfo: {
        studentPass: false,
        reservationSeats: [
            {
                id: 'g1',
                infoId: 'g1_info_1'
            },
            {
                id: 'g1',
                infoId: 'g1_info_2'
            }
        ]
    },
    barSelectedSeats: null,
    notReal: true
}

// export let CancelledReservations: Reservation = {
//     id: 1,
//     comment: null,
//     storeId: 1,
//     couponcode:  '123f45',
//     dealId: 1,
//     discount: null,
//     fullname: 'Kwstas Theofanis',
//     people: 6,
//     phone: '+306970665992',
//     pointsburned: 2000,
//     price: 80,
//     bottles: 1,
//     wishDate: new Date(),
//     liveStagesInfo: {
//         studentPass: false,
//         reservationSeats: [
//             {
//                 id: 'g1',
//                 infoId: 'g1_info_1'
//             },
//         ]
//     },
//     barSelectedSeats: null
// }

export let storesTabStores: ListingStores[] = [
    {
        id: 1,
        name: 'Mylos',
        city: 'Πετρούπολη',
        stars: 4.9, // synolika stars magaziou
        starsCount: 1345,
        hasParties: true, //afora tin imera pou zitaw thn pliroforia. Opote an steilw simera. moy stelnei gia simera an exei party
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 70,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true,
    },
    {
        id: 3,
        name: 'Ηλύσια Πεδία',
        city: 'Ζωγράφου',
        stars: 4.5,
        starsCount: 2345,
        hasParties: true,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 0,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.RAKADIKA,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 2,
        name: 'Jojo with both',
        city: 'Αθήνα',
        stars: 2,
        starsCount: 7,
        hasParties: false,
        hasDeals: false,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 62,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: false,
        createDate: new Date(),
        online: true
    },
    {
        id: 4,
        name: 'Voodoo Live Stage',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: false,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 100,
        minimumReservationPersons: 4,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        isOpen: true,
        createDate: new Date(),
        online: false
    },
    {
        id: 5,
        name: 'Αλχημιστής',
        city: 'Πετρούπολη',
        stars: 5,
        starsCount: 453,
        hasParties: false,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 15,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.BARS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 6,
        name: 'Club with Plan',
        city: 'Πετρούπολη 2',
        stars: 5,
        starsCount: 436,
        hasParties: true,
        hasDeals: false,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 64,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 7,
        name: 'Αλχημιστης with Plan',
        city: 'Πετρούπολη 2',
        stars: 5,
        starsCount: 436,
        hasParties: true,
        hasDeals: false,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 0,
        minimumReservationPersons: 0,
        storeType: StoreTypeIdEnum.BARS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 8,
        name: 'Αλχημιστης with both',
        city: 'Πετρούπολη 2',
        stars: 5,
        starsCount: 436,
        hasParties: true,
        hasDeals: false,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 0,
        minimumReservationPersons: 0,
        storeType: StoreTypeIdEnum.BARS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 9,
        name: 'Bolivar with both as club',
        city: 'Φάληρο',
        stars: 4.9,
        starsCount: 1345,
        hasParties: true,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 80,
        minimumReservationPersons: 6,
        storeType: StoreTypeIdEnum.BAR_CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 10,
        name: 'Bolivar that is only club',
        city: 'Φάληρο',
        stars: 4.9,
        starsCount: 1345,
        hasParties: true,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 80,
        minimumReservationPersons: 6,
        storeType: StoreTypeIdEnum.BAR_CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 11,
        name: 'Voodoo Live Stage Regular',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: false,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 100,
        minimumReservationPersons: 4,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 12,
        name: 'Μυλος αλα Bar',
        city: 'Πετρούπολη',
        stars: 5,
        starsCount: 453,
        hasParties: false,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 15,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS_BARS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
      id: 13,
      name: 'Mylos',
      city: 'Πετρούπολη',
      stars: 4.9, // synolika stars magaziou
      starsCount: 1345,
      hasParties: true, //afora tin imera pou zitaw thn pliroforia. Opote an steilw simera. moy stelnei gia simera an exei party
      hasDeals: true,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 70,
      minimumReservationPersons: 5,
      storeType: StoreTypeIdEnum.CLUBS,
      isOpen: true,
      createDate: new Date(),
      online: true
  },
  {
      id: 14,
      name: 'Ηλύσια Πεδία',
      city: 'Ζωγράφου',
      stars: 4.5,
      starsCount: 2345,
      hasParties: true,
      hasDeals: true,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 0,
      minimumReservationPersons: 5,
      storeType: StoreTypeIdEnum.RAKADIKA,
      isOpen: true,
      createDate: new Date(),
      online: true
  },
  {
      id: 15,
      name: 'Jojo with both',
      city: 'Αθήνα',
      stars: 2,
      starsCount: 7,
      hasParties: false,
      hasDeals: false,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 62,
      minimumReservationPersons: 5,
      storeType: StoreTypeIdEnum.CLUBS,
      isOpen: false,
      createDate: new Date(),
      online: true
  },
  {
      id: 16,
      name: 'Voodoo Live Stage',
      city: 'Αθήνα',
      stars: 3.5,
      starsCount: 34,
      hasParties: false,
      hasDeals: true,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 100,
      minimumReservationPersons: 4,
      storeType: StoreTypeIdEnum.LIVESTAGES,
      isOpen: true,
      createDate: new Date(),
      online: true
  },
  {
      id: 17,
      name: 'Αλχημιστής',
      city: 'Πετρούπολη',
      stars: 5,
      starsCount: 453,
      hasParties: false,
      hasDeals: true,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 15,
      minimumReservationPersons: 5,
      storeType: StoreTypeIdEnum.BARS,
      isOpen: true,
      createDate: new Date(),
      online: true
  },
  {
      id: 18,
      name: 'Club with Plan',
      city: 'Πετρούπολη 2',
      stars: 5,
      starsCount: 436,
      hasParties: true,
      hasDeals: false,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 64,
      minimumReservationPersons: 5,
      storeType: StoreTypeIdEnum.CLUBS,
      isOpen: true,
      createDate: new Date(),
      online: true
  },
  {
      id: 19,
      name: 'Αλχημιστης with Plan',
      city: 'Πετρούπολη 2',
      stars: 5,
      starsCount: 436,
      hasParties: true,
      hasDeals: false,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 0,
      minimumReservationPersons: 0,
      storeType: StoreTypeIdEnum.BARS,
      isOpen: true,
      createDate: new Date(),
      online: true
  },
  {
      id: 20,
      name: 'Αλχημιστης with both',
      city: 'Πετρούπολη 2',
      stars: 5,
      starsCount: 436,
      hasParties: true,
      hasDeals: false,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 0,
      minimumReservationPersons: 0,
      storeType: StoreTypeIdEnum.BARS,
      isOpen: true,
      createDate: new Date(),
      online: true
  },
  {
      id: 21,
      name: 'Bolivar with both as club',
      city: 'Φάληρο',
      stars: 4.9,
      starsCount: 1345,
      hasParties: true,
      hasDeals: true,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 80,
      minimumReservationPersons: 6,
      storeType: StoreTypeIdEnum.BAR_CLUBS,
      isOpen: true,
      createDate: new Date(),
      online: true
  },
  {
      id: 22,
      name: 'Bolivar that is only club',
      city: 'Φάληρο',
      stars: 4.9,
      starsCount: 1345,
      hasParties: true,
      hasDeals: true,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 80,
      minimumReservationPersons: 6,
      storeType: StoreTypeIdEnum.BAR_CLUBS,
      isOpen: true,
      createDate: new Date(),
      online: true
  },
  {
      id: 23,
      name: 'Voodoo Live Stage Regular',
      city: 'Αθήνα',
      stars: 3.5,
      starsCount: 34,
      hasParties: false,
      hasDeals: true,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 100,
      minimumReservationPersons: 4,
      storeType: StoreTypeIdEnum.LIVESTAGES,
      isOpen: true,
      createDate: new Date(),
      online: true
  },
  {
      id: 24,
      name: 'Μυλος αλα Bar',
      city: 'Πετρούπολη',
      stars: 5,
      starsCount: 453,
      hasParties: false,
      hasDeals: true,
      attachmentId: LOGO_IMAGE,
      minimumReservationPrice: 15,
      minimumReservationPersons: 5,
      storeType: StoreTypeIdEnum.CLUBS_BARS,
      isOpen: true,
      createDate: new Date(),
      online: true
  },
]

export let FilteredStores: ListingStores[] = [
    // {
    //     id: 1,
    //     name: 'Mylos',
    //     city: 'Πετρούπολη',
    //     stars: 4.9,
    //     starsCount: 1345,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 70,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: true
    // },
    // {
    //     id: 5,
    //     name: 'Ηλύσια Πεδία',
    //     city: 'Ζωγράφου',
    //     stars: 4.5,
    //     starsCount: 2345,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 10,
    //     minimumReservationPersons: 5,
    //     storeType: 2,
    //     isOpen: true
    // },
    // {
    //     id: 2,
    //     name: 'Jojo',
    //     city: 'Αθήνα',
    //     stars: 2,
    //     starsCount: 7,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 62,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: false
    // },
    {
        id: 3,
        name: 'Voodoo',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: true,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 63,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: true,
        createDate: new Date(),
        online: true,
    },
    // {
    //     id: 4,
    //     name: 'Dirty Blonde',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 453,
    //     hasParties: false,
    //     hasDeals: false,
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 64,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: true
    // },
    // {
    //     id: 5,
    //     name: 'Why Sleep',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 6787,
    //     hasParties: false,
    //     hasDeals: true,
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 65,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: false
    // },
    // {
    //     id: 6,
    //     name: 'Kolasi',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 123,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 66,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: true
    // }
]

export let FLOOR_PLAN_INFO_1: FloorPlanInfo = {
    reservedSeatsInfo: [
        {
            id: 'g1',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g2',
            isAvailable: false,
            image: null,
            userId: 0
        },

        {
            id: 'g3',
            isAvailable: true,
            image: null,
            userId: 0
        },

        {
            id: 'g4',
            isAvailable: true,
            image: null,
            userId: 0
        }
    ]
}

export let FLOOR_PLAN_INFO_2: FloorPlanInfo = {
    // it has the picture if someone has already did a reservations
    reservedSeatsInfo: [
        {
            id: 'g1',
            isAvailable: true,
            image: null,
            userId: 0
        },
        {
            id: 'g2',
            isAvailable: true,
            image: null,
            userId: 0
        },

        {
            id: 'g3',
            isAvailable: false,
            image: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQMAAADCCAMAAAB6zFdcAAABcVBMVEX////tGjsDTqJFltH4mB34kgD3jwAATKFHmdMASaAAS6EAQJ34lAAAOJpAlNAAP5zsACbsACrsAC7tEzcAUagzj84ARJ4AO5vsACLtDDQASafzFzX4lhP/mAAARp8AN5r5x8z7yZn+9u2Ftt7K1Ob3rLT1+PvxaHf5Ey7sAB382rr+8OP5ojz6v4Rtqdnk7venuNZjhLseWaeRps3xX3DvQVfwVWj83+Lyc4H+9vj5rFmPOnr4vML95tHkHkP6s2m2xN3B2e11kcH93cCWv+K00erS4/IveLwiaLItYatVeraardEALZZHcLH72dz1m6X3iJM1QZS9LWCCPYDWJE6qM2xxQYdHPI7vO1P3qrLrAAr6uXmeNnP5pEP80qtZRZD0q17FqZO4L2Skj4TkmETZEUPZmVlxmLuVmaHAmXn3lUzcw63xVDX0ci32iCeMhJlYX463gFwzT5D1gCqoemd9a37SikZoZIf1kZDijCc3g8MQliN6AAAJjklEQVR4nO2d+Vvb6BHHbRlLlg/5voIwNpbNZXxhsE1IcAgQDGUhSQ92CXTbbtttu7vtHj2Wv76vTkuyXiMZY0nsfH7Ik2DLeef7zMw7M3otPB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBnSZVrbrdO2wRBDM8OzwcNu9czdxrnF5FopkAHKUSQLmRC2UKrWbV7WXOEu/jVcjYaDYUKQUKBojPLFwO7lzYnOCLU2m5yiOb2RTZEj2QggqHMtt3LmwdcUxP63FlErQKVCZ3btTIbaZxlKbUKofaJ3UuygYEmIIjg8i8iIHRU2xoRiOiF3St6Qvqf7V9edXa8+XgsFkt4r3d7V5ViF71wGtSIUGg/z32yW+m9zsXiiXw+mfSKJJP5RDyWi+1cVd6nUmoRaOL5ibDfy+fiedl2PUiKNe+Hj4RKB7pt95JnS3EV2Y8xf0R+ce3XLylFhcIzygn9y0TsYQEkf0AyfJSdIXRo99JnRHd1PWFSAFmGxd8QogrLnN2rnwXdzrpZF1CxuPbhPa8CFbR7/TOgN40CPHlRBfc3D8WEtSjQqcBHxLLLN8je+vQK8Cwmf5squDot9q8f4QQSax+IiIsdoRvHlUOWXMH7O/dmhOL6LCRArL2025RpKT4yFaiIXdltzHTMUAIkwqrd5kxDd5YSeL3xXbsNsk4/MaNcIJPo2G2SZa61tWEymcwLJKeWJt6z2yaL9JS6gB+PrMe9O7ud1dXVTmf32hvLCTMUy2LkLu22yhL7YjLIx3OJzuV+t699td8tVi5717EcUsKKCOtFW4yZjn4crTgZz3Uq3Ulv6+5fdhJm5ioysf6kj3MWnbw3n9upmFpxt9LzmtUh757NAdWHud3PLFzQrXRypqZMscqTLXrGeBPeouWLij0zwza3RMPnX0xZ1BV7sYearLxLNsgvHrGH7e88MHRan5hlncLlmASvNko3ezXWTwr42dreTenu1Yrx5d2rtcVJjuCKxkHjrSsbNzXS7w+zLLuggP4R9vtJ/97WxqbBB2Q/5Seo4AZHKI7+ullC9quN14GUINmDO51DNLJE6qUXq0LeBW20krg3bskw3n5RBN4bantbGm8YhAgilXqZxKkQn79NU3LH+icLgNLDwoFRVtjOiDeYPq0ZZ8f4vg3mTMGrBf9D9m9tYJLimXQIIUV8WDPaKfPuaKK3yAk+gATYuzPKhRIZ5UhO6vevjQIiNz9DpudLvBMgAQ42Jl6MUuKI1CcDV4gV52PGY/gDVoIwuTdZAI+YElUivB93hYTzd4YjjAQoSZYwKUDNYUFzHIdI/XFNp0Fy5+mNeBwnf1oyVIDce2vq+jZF6ET4qBfB8QmB+cogH7LkwYQsqKYaIfSk3nu1SSHn8FLxTXrcDVjyxkQQiGjTgcxrTang9Aqh7tNrwJJfmvQBHn06kPizWoSEs4erjbReA3/tlZUP0GcDIxEc3jIcp9M6JyhZul5THagIcaobFg7vn8tM+i+qnOi/NZ0IRM4zxhpkq/3RDYmks0erPoZR7Y3kltXrdYd1ZShCfQPT2QVCNe3zBRQNSHMVgfr68Z1RgG6hFysxWYPrJ1j6zEAp0acEg9/CdiDRNNwZUTpo8q/u5t3gBydIA+avS9NK4LkwDgUiK3zppZ9zQz7gNZAcgbS0JYrgQoGixNcvEy7YFwQNhIxAPtggGtDE7Ary4bx+zAX1gagB8/USezDN5Re0sQahgfSGq7zz60RRA1/6b6TFukCggQkFIiu/4+9J5/cLDVEDX/of0g8sSbFt3CsQ9Jn0hhor9o1W7ufOH0kDhpFOlq6YGZvIEJhmQQqFlQV24RsXzA8YxichH6+tbZlVgYtiQkE8qrvBD+u/dXx5gFpnWQMmIP/ogLwxVymcYTKiUCSij+GLju9cME88UvxgJEKJNDVHwxUHRJTzeO7kOzYumCu/SftGIsjh8JZk/eGth5wBlxEJ2rMxumXDa/DURjyS6kgDlQibC+GFMFkrTZQhg8mIhX8uqG7bOb1K5AkwKhEY5bvtfDSzE2XAtUvEi5/VQ1rnh4I6IfAipJXvrt8Jt9+QDOyWcW4Ym6lLBP+lGc55k9652TItJ6pg4IulY/mFlZoU06yfvC2NNVTYjfHFf9Ru8J037uhCWYRhtCKUlVdKyp1Y/vBFTXsIZYjpmqkfNG7woyuOHxxpHQFlRiUpbN6qbsPxx3H8tZvSxqtNVERxmFkq8eJ7zS2bb+Kf22mcSRo6DdTx4LkLh7VjZ0EJklz6AZMNKEI7qve+ttE085SZMRHqo++lGR5NYL9/Yc4Nflx3drskM+4IaH8YucLKwbgKS7hNgWpr3SDn8DJZYdwReFcYPQZnU6/C0k8m3eBbRw8S1VTHHYF3haPROzZvSE1ewDRL+k2BdPRMXcuxkQiagPCslMJKAbz0b5wG2trA7xov4KkbRAMfED6VCp63e6QgA/sVLhLo/6rcgCX/Z5s901BNG4vAaFVYubtFMmD3RdQpjBTw37pjRxhxYhgNggrMsfoL3Ct3e/iE+JPkBqjLMHmQx1EYpwRBBSZdVj8FDHe3XUqIQlk9uel2LPqSWesMgZEzDHEJMfszMt9/iz3P6gLKE0RAKqTrogyHuLFB6GvUSrjXfJGJIkgyNAbLmIRIP4/nIk0KB1mG9P27Nk0Hx4XIaB994doHYeATo4pAIHD/7hQJwT9VVbnLon4oUuNNuW6fEY/lBFMnGOgQQB5xOmwTtEBUOHPhqZ4cH9WRrxw98P84mmrAjCuopQjwEXJ/X67XA3yopBm0l76x24xHcmTSFVRK8H8g06XrGJ+bn7ks5rGGJVcYQzWPdCOcVA4eW3YFBffHwYW0o1XL06mAqmrX7oky3LIcyo26dRVQRf0cni7cWh7If20gX7AiA99g2rjy2VENZc+UrF49Ykw7g27Q4Gq4ZTpyNir5TsqBgAkBmHTd7alQTTNC0NFM65w7aTQa3GB7eHofmKgDKowCR26uCAw4jwi/TyCURURDBYqi6eG7tFAQ6qVg+MIQ9ZJ2L3n2NMe6YypI0+3Td/dMQAXfSpefo/0CHG10yIYXgibaw1OBdntg9zKfmFYEMy9DvTIVpOho1L3PiDQNN8zipoYEnSWadq9vPnAXkcz4KQuqEMq2nsUjpM3ROD+NhDLK2CxII/upw4Hdy5o3Ve68NaT5XTIbHLa2f4G/jEmhWnV9NwgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGCS/wMHxhBzvxso0gAAAABJRU5ErkJggg==",
            userId: 1
        },

        {
            id: 'g4',
            isAvailable: false,
            image: "https://i.pinimg.com/736x/de/a0/f3/dea0f3b7f480b1151c08db4a402a43b9.jpg",
            userId: 5
        }
    ]
}

export let BAR_SEATS_INFO_1: BarReservedSeats = {
    reservedSeatsInfo: [
        {
            infoId: 'b1',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b2',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b3',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false //gemisan oles oi theseis apo auto kai den exei alles
        },
        {
            infoId: 'b4',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b5',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b6',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b7',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b8',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b9',
            isAvailable: Math.floor(Math.random() * 10) > 5 ? true : false
        },
        {
            infoId: 'b10',
            isAvailable: true
        },
        {
            infoId: 'b11',
            isAvailable: false
        },
        {
            infoId: 'b12',
            isAvailable: false
        },
    ]
}

export let BAR_SEATS_INFO_2: BarReservedSeats = {
    reservedSeatsInfo: [
        {
            infoId: 'b1',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false
        },
        {
            infoId: 'b2',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false
        },
        {
            infoId: 'b3',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false //gemisan oles oi theseis apo auto kai den exei alles
        },
        {
            infoId: 'b4',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false
        },
        {
            infoId: 'b5',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false
        },
        {
            infoId: 'b6',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false
        },
        {
            infoId: 'b7',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false
        },
        {
            infoId: 'b8',
            isAvailable: true
        },
        {
            infoId: 'b9',
            isAvailable: Math.floor(Math.random() * 10) > 6 ? true : false
        },
        {
            infoId: 'b10',
            isAvailable: false
        },
        {
            infoId: 'b11',
            isAvailable: true
        },
        {
            infoId: 'b12',
            isAvailable: true
        },
    ]
}

export let StorePageStoreMock: ListingStore[] = [
    {
        id: 1,
        storeType: StoreTypeIdEnum.CLUBS,
        name: 'Mylos',
        attachmentId: IMAGE_1,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: null,
        info: {
            about: 'Το Mylos club υπάρχει εδω και 15 χρόνια. \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
            facebook: 'https://www.facebook.com/MYLOS-173618299411072',
            instagram: 'https://www.instagram.com/mylos_petroupoli/'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, 7, 7),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 2),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 4),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 5),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 7),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 8),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 9),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 11),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 12),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 13),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 14),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 16),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 17),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 18),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 20),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 21),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 22),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 24),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: true,
                deals: [
                ],
                event: {
                    eventName: 'Τα σπαμε ολα',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 26),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 27),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 29),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 2',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '30'
                    },
                    {
                        hours: '0', //Ειναι 12 το βραδυ
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 31),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 1),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα 3',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            }
        ]
    },
    {
        id: 2,
        storeType: StoreTypeIdEnum.CLUBS,
        name: 'Jojo with both',
        attachmentId: IMAGE_2,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 21,
        peopleEnabled: true,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 3,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    }
                ]
            }
        },
        info: {
            about: 'Το Jojo club υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: false,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα την Κυριακη',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                ],
                specialFloorPlan: {
                    maxSeats: 1,
                    plan: SVGTEST,
                    seats: {
                        seatsNumber: 55,
                        seatsInfo: [
                            {
                                id: 'g1',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g2',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g3',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g4',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            }
                        ]
                    }
                }
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 11),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
  
  
                    },
                ],
                event: {
                    eventName: 'Τα σπαμε ολα την Τριτη',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 81.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 12),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα την Παρασκευη',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικά'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ],
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 22),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα σπαμε ολα την Παρασκευη',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικά'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ],
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '1',
                        minutes: '30'
                    },
                    {
                        hours: '1',
                        minutes: '00'
                    },
                ]
            }
        ]
    },
    {
        id: 3,
        storeType: StoreTypeIdEnum.RAKADIKA,
        name: 'Ηλύσια Πεδία',
        attachmentId: IMAGE_3,
        bannerId: BANNER_RAKADIKA,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 15,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: {
            maxSeats: 0,
            plan: null,
            seats: null
        },
        info: {
            about: 'Τα Ηλισια Πεδια υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\n\n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 8,
                        price: 10,
                        description: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί'
  
                    },
                ],
                event: {
                    eventName: 'Τα τρωμε ολα',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics:[
                    {
                        id: 2,
                        name: 'Λαικά'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ],
                people: 0, // προσοχη στα ρακαδικα αυτο ειναι 1 ή 0. δηλαδη με ελαχιστη ή οχι καταναλωση
                price: 0, // 0 ή μεγαλυτερο του μηδενοσ με την απο πανω επεξηγηση
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        discount: '5'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        discount: '50'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 4,
                        price: 8,
                        description: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί'
  
                    },
                ],
                event: {
                    eventName: 'Τα τρωμε ολα 2',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 1,
                price: 10,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        discount: '5'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        discount: '50'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        discount: '50'
                    },
                    {
                        hours: '0',
                        minutes: '0',
                        discount: '50'
                    },
                    {
                        hours: '0',
                        minutes: '30',
                        discount: '50'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 6,
                        price: 10,
                        description: '1 μεγαλη ποικιλία 1 ορεκτικό και 2 λίτρα κρασί'
  
                    },
                    {
                        id: 2,
                        maxPeople: 6,
                        price: 10,
                        description: '1 μεγαλη ποικιλία και 3 λίτρα κρασί'
  
                    }
                ],
                event: {
                    eventName: 'Εντεχνη βραδια',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 1,
                price: 10,
                dayTimes: [
                    {
                        hours: '20',
                        minutes: '00',
                        discount: '5'
                    },
                    {
                        hours: '18',
                        minutes: '30',
                        discount: '20'
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        discount: '0'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 20),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 6,
                        price: 10,
                        description: '1 μεγαλη ποικιλία 1 ορεκτικό και 2 λίτρα κρασί'
  
                    },
                    {
                        id: 2,
                        maxPeople: 6,
                        price: 10,
                        description: '1 μεγαλη ποικιλία και 3 λίτρα κρασί'
  
                    }
                ],
                event: {
                    eventName: 'Εντεχνη βραδια',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 1,
                price: 10,
                dayTimes: [
                    {
                        hours: '20',
                        minutes: '00',
                        discount: '5'
                    },
                    {
                        hours: '18',
                        minutes: '30',
                        discount: '20'
                    },
                    {
                        hours: '22',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '00',
                        discount: '0'
                    },
                    {
                        hours: '21',
                        minutes: '30',
                        discount: '0'
                    },
                ]
            }
        ]
    },
    {
        id: 4,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        name: 'Voodoo Live stage',
        attachmentId: IMAGE_2,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 18,
        peopleEnabled: true,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 3,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    }
                ]
            }
        },
        info: {
            about: 'Το Voodoo υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: false,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 9),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Jazz βραδια',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '23',
                        minutes: '00',
                    },
                    {
                        hours: '23',
                        minutes: '30',
                    },
                    {
                        hours: '0',
                        minutes: '00',
                    },
                    {
                        hours: '0',
                        minutes: '30',
                    },
                    {
                        hours: '1',
                        minutes: '00',
                    },
                    {
                        hours: '1',
                        minutes: '30',
                    },
                    {
                        hours: '2',
                        minutes: '00',
                    },
                    {
                        hours: '2',
                        minutes: '30',
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [],
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '23',
                        minutes: '00',
                    },
                    {
                        hours: '23',
                        minutes: '30',
                    },
                    {
                        hours: '0',
                        minutes: '00',
                    },
                    {
                        hours: '0',
                        minutes: '30',
                    },
                    {
                        hours: '1',
                        minutes: '00',
                    },
                    {
                        hours: '1',
                        minutes: '30',
                    },
                    {
                        hours: '2',
                        minutes: '00',
                    },
                    {
                        hours: '2',
                        minutes: '30',
                    },
                ],
                specialFloorPlan: {
                    maxSeats: 1,
                    plan: SVGTEST,
                    seats: {
                        seatsNumber: 55,
                        seatsInfo: [
                            {
                                id: 'g1',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g1_info_1',
                                        people: '4-6 ατόμα',
                                        minPeople: 4,
                                        maxPeople: 6,
                                        minPrice: 300
                                    }
                                ]
                            },
                            {
                                id: 'g2',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g2_info_1',
                                        people: '5-6 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 6,
                                        minPrice: 350
                                    }
                                ]
                            },
                            {
                                id: 'g3',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g3_info_1',
                                        people: '3-6 ατόμα',
                                        minPeople: 3,
                                        maxPeople: 6,
                                        minPrice: 520,
                                    },
                                    {
                                        infoId: 'g3_info_2',
                                        people: '5-8 ατόμα',
                                        minPeople: 5,
                                        maxPeople: 8,
                                        minPrice: 550,
                                    }
                                ]
                            },
                            {
                                id: 'g4',
                                seatInfoDetails: [
                                    {
                                        infoId: 'g4_info_1',
                                        people: '6-8 ατόμα',
                                        minPeople: 6,
                                        maxPeople: 8,
                                        minPrice: 551
                                    }
                                ]
                            }
                        ]
                    }
                }
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 22),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 6,
                        price: 400,
                        description: 'Με 3 μπουκάλια δώρο μία κανάτα',
  
                    },
                ],
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '23',
                        minutes: '00',
                    },
                    {
                        hours: '23',
                        minutes: '30',
                    },
                    {
                        hours: '0',
                        minutes: '00',
                    },
                    {
                        hours: '0',
                        minutes: '30',
                    },
                    {
                        hours: '1',
                        minutes: '00',
                    },
                    {
                        hours: '1',
                        minutes: '30',
                    },
                    {
                        hours: '2',
                        minutes: '00',
                    },
                    {
                        hours: '2',
                        minutes: '30',
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 19),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 500,
                        description: 'Με 4 μπουκάλια δώρο 2 κανάτες',
  
                    },
                    {
                        id: 2,
                        maxPeople: 8,
                        price: 250,
                        description: 'Με 2 μπουκάλια δώρο μία μπασκέτα γαρύφαλλα',
  
                    }
                ],
                musics: [] ,
                people: 6,
                price: 190,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '23',
                        minutes: '00',
                    },
                    {
                        hours: '23',
                        minutes: '30',
                    },
                    {
                        hours: '0',
                        minutes: '00',
                    },
                    {
                        hours: '0',
                        minutes: '30',
                    },
                    {
                        hours: '1',
                        minutes: '00',
                    },
                    {
                        hours: '1',
                        minutes: '30',
                    },
                    {
                        hours: '2',
                        minutes: '00',
                    },
                    {
                        hours: '2',
                        minutes: '30',
                    },
                ]
            }
        ]
    },
    {
        id: 5,
        storeType: StoreTypeIdEnum.BARS,
        name: 'Αλχημιστής',
        attachmentId: IMAGE_4,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: null,
        info: {
            about: 'Ο Αλχημιστης υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        barSeats: {
            maxSeats: 4,
            barSeatsInfo: [
                {
                    id: 1,
                    name: 'Εσωτερικός χώρος',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b4',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.BARSEAT
                        },
                        {
                            infoId: 'b6',
                            people: '9 άτομα',
                            minPeople: 9,
                            maxPeople: 9,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 2,
                    name: 'Έξωτερικός χώρος',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b1',
                            people: '6 άτομα',
                            minPeople: 6,
                            maxPeople: 6,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b2',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b3',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 3,
                    name: 'Ταράτσα',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b7',
                            people: '3 άτομα',
                            minPeople: 8,
                            maxPeople: 8,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.STAND
                        },
                        {
                            infoId: 'b8',
                            people: '2-3 άτομα',
                            minPeople: 5,
                            maxPeople: 5,
                            minPrice: 30,
                            seatName: BarSeatsNameEnum.BARSEAT
                        },
                        {
                            infoId: 'b9',
                            people: '10 άτομα',
                            minPeople: 10,
                            maxPeople: 10,
                            minPrice: 100,
                            seatName: BarSeatsNameEnum.SOFA
                        }
                    ]
                },
                {
                    id: 4,
                    name: 'Αλχημιστής Αυλή',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b10',
                            people: '8 άτομα-',
                            minPeople: 8,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b11',
                            people: '5 άτομα-',
                            minPeople: 5,
                            maxPeople: 5,
                            minPrice: 50,
                            seatName: BarSeatsNameEnum.STAND
                        },
                        {
                            infoId: 'b12',
                            people: '4 άτομα-',
                            minPeople: 4,
                            maxPeople: 4,
                            minPrice: 40,
                            seatName: BarSeatsNameEnum.STAND
                        }
                    ]
                },
            ]
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 20),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 31),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Jazz βραδια',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            }
        ]
    },
    {
        id: 6,
        storeType: StoreTypeIdEnum.CLUBS,
        name: 'Club with Plan',
        attachmentId: IMAGE_4,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 22,
        peopleEnabled: false,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 3,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    }
                ]
            }
        },
        info: {
            about: 'Το Club with Plan υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
  facebook: 'facebook',
  instagram: 'instagram'
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 9),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στο 1 μπουκάλι δώρο 2 ορεκτικά της επιλογής σας',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 5,
                price: 90,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 18),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα Τσιφτετελια ειναι θρησκεια',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
  
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    },
                    {
                        id: 2,
                        maxPeople: 12,
                        price: 320,
                        description: 'Στα 4 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
  
  
                    }
                ],
                event: {
                    eventName: 'Τα Τσιφτετελια ειναι θρησκεια',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 6,
                price: 82.1,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
  
                ]
            }
        ]
    },
    {
        id: 7,
        storeType: StoreTypeIdEnum.BARS,
        name: 'Αλχημιστής with Plan',
        attachmentId: IMAGE_4,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: false,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 4,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        name: 'Εσωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        name: 'Έξωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        name: 'Ταράτσα',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        name: 'Αλχημιστής Αυλή',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 5,
                                maxPeople: 5,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    }
                ]
            }
        },
        info: {
            about: 'Ο Αλχημιστης υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: false,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 23),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 24),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Jazz Βραδιά',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Jazz Βραδιά',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            }
        ]
    },
    {
        id: 8,
        storeType: StoreTypeIdEnum.BARS,
        name: 'Αλχημιστής with both',
        attachmentId: IMAGE_4,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 4,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        name: 'Εσωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        name: 'Έξωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        name: 'Ταράτσα',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        name: 'Αλχημιστής Αυλή',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 5,
                                maxPeople: 5,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    }
                ]
            }
        },
        info: {
            about: 'Ο Αλχημιστης υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
  facebook: 'facebook',
  instagram: 'instagram'
        },
        barSeats: {
            maxSeats: 4,
            barSeatsInfo: [
                {
                    id: 1,
                    name: 'Εσωτερικός χώρος',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b4',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.BARSEAT
                        },
                        {
                            infoId: 'b6',
                            people: '9 άτομα',
                            minPeople: 9,
                            maxPeople: 9,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 2,
                    name: 'Έξωτερικός χώρος',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b1',
                            people: '6 άτομα',
                            minPeople: 6,
                            maxPeople: 6,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b2',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b3',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 3,
                    name: 'Ταράτσα',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b7',
                            people: '3 άτομα',
                            minPeople: 3,
                            maxPeople: 3,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.STAND
                        },
                        {
                            infoId: 'b8',
                            people: '2-3 άτομα',
                            minPeople: 2,
                            maxPeople: 3,
                            minPrice: 30,
                            seatName: BarSeatsNameEnum.BARSEAT
                        },
                        {
                            infoId: 'b9',
                            people: '10 άτομα',
                            minPeople: 10,
                            maxPeople: 10,
                            minPrice: 100,
                            seatName: BarSeatsNameEnum.SOFA
                        }
                    ]
                },
                {
                    id: 4,
                    name: 'Αλχημιστής Αυλή',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b10',
                            people: '8 άτομα-',
                            minPeople: 8,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b11',
                            people: '5 άτομα-',
                            minPeople: 5,
                            maxPeople: 5,
                            minPrice: 50,
                            seatName: BarSeatsNameEnum.STAND
                        },
                        {
                            infoId: 'b12',
                            people: '4 άτομα-',
                            minPeople: 4,
                            maxPeople: 4,
                            minPrice: 40,
                            seatName: BarSeatsNameEnum.STAND
                        }
                    ]
                },
            ]
        },
        participationPoints: false,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 24),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 26),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Ξανά Jazz βραδιά',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            }
        ]
    },
    {
        id: 9,
        storeType: StoreTypeIdEnum.BAR_CLUBS,
        name: 'Bolivar with both as club',
        attachmentId: IMAGE_4,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 4,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        name: 'Εσωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        name: 'Έξωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        name: 'Ταράτσα',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        name: 'Αλχημιστής Αυλή',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 5,
                                maxPeople: 5,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    }
                ]
            }
        },
        info: {
            about: 'Το Bolivar υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: false,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 4,
                price: 400,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 27),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 80,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 28),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 2 γυρες σφηνακια',
  
  
                    },
                ],
                event: {
                    eventName: 'Blues - Jazz βραδιές',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 8,
                price: 100,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            }
        ]
    },
    {
        id: 10,
        storeType: StoreTypeIdEnum.BAR_CLUBS,
        name: 'Bolivar that is only club',
        attachmentId: IMAGE_4,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: {
            maxSeats: 0,
            plan: SVGTEST,
            seats: null
        },
        info: {
            about: 'Το Bolivar υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
  facebook: 'facebook',
  instagram: 'instagram'
        },
        participationPoints: false,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 12),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 6,
                price: 80,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 13),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 2 γυρες σφηνακια',
  
  
                    },
                ],
                event: {
                    eventName: 'Μεγαλή Jazz βραδιά',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 8,
                price: 100,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 25),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 240,
                        description: 'Στα 3 μπουκάλια δώρο 2 γυρες σφηνακια',
  
  
                    },
                ],
                event: {
                    eventName: 'Μεγαλή Jazz βραδιά',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 8,
                price: 160,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            }
        ]
    },
    {
        id: 11,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        name: 'Voodoo Live stage Regular as club',
        attachmentId: IMAGE_4,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 18,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: {
            maxSeats: 0,
            plan: SVGTEST,
            seats: null
        },
        info: {
            about: 'Το Voodoo υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: false,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Ο Κιάμος στο Live της ζωής του',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '23',
                        minutes: '00',
                    },
                    {
                        hours: '23',
                        minutes: '30',
                    },
                    {
                        hours: '0',
                        minutes: '00',
                    },
                    {
                        hours: '0',
                        minutes: '30',
                    },
                    {
                        hours: '1',
                        minutes: '00',
                    },
                    {
                        hours: '1',
                        minutes: '30',
                    },
                    {
                        hours: '2',
                        minutes: '00',
                    },
                    {
                        hours: '2',
                        minutes: '30',
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 14),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 6,
                        price: 400,
                        description: 'Με 3 μπουκάλια δώρο μία κανάτα',
  
                    },
                ],
                event: {
                    eventName: 'Ο Κιάμος στο Live της ζωής του',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '23',
                        minutes: '00',
                    },
                    {
                        hours: '23',
                        minutes: '30',
                    },
                    {
                        hours: '0',
                        minutes: '00',
                    },
                    {
                        hours: '0',
                        minutes: '30',
                    },
                    {
                        hours: '1',
                        minutes: '00',
                    },
                    {
                        hours: '1',
                        minutes: '30',
                    },
                    {
                        hours: '2',
                        minutes: '00',
                    },
                    {
                        hours: '2',
                        minutes: '30',
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 15),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 500,
                        description: 'Με 4 μπουκάλια δώρο 2 κανάτες',
  
                    },
                    {
                        id: 2,
                        maxPeople: 8,
                        price: 250,
                        description: 'Με 2 μπουκάλια δώρο μία μπασκέτα γαρύφαλλα',
  
                    }
                ],
                event: {
                    eventName: 'Τερζής και χαμός',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 6,
                price: 190,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '23',
                        minutes: '00',
                    },
                    {
                        hours: '23',
                        minutes: '30',
                    },
                    {
                        hours: '0',
                        minutes: '00',
                    },
                    {
                        hours: '0',
                        minutes: '30',
                    },
                    {
                        hours: '1',
                        minutes: '00',
                    },
                    {
                        hours: '1',
                        minutes: '30',
                    },
                    {
                        hours: '2',
                        minutes: '00',
                    },
                    {
                        hours: '2',
                        minutes: '30',
                    },
                ]
            }
        ]
    },
    {
        id: 12,
        storeType: StoreTypeIdEnum.CLUBS_BARS,
        name: 'Μύλος αλα Bar',
        attachmentId: IMAGE_4,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: false,
        floorPlan: {
            maxSeats: 0,
            plan: null,
            seats: null
        },
        info: {
            about: 'Ο μύλος υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        barSeats: {
            maxSeats: 2,
            barSeatsInfo: [
                {
                    id: 1,
                    name: 'VIP',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b4',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 120,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b6',
                            people: '9 άτομα',
                            minPeople: 9,
                            maxPeople: 9,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 2,
                    name: 'Κεντρική Αίθουσα',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b1',
                            people: '6 άτομα',
                            minPeople: 6,
                            maxPeople: 6,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b2',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b3',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 90,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                }
            ]
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 24),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 31),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Jazz βραδια',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            }
        ]
    },
    {
        id: 13,
        storeType: StoreTypeIdEnum.CLUBS_BARS,
        name: 'Μύλος αλα Bar with Both',
        attachmentId: IMAGE_4,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 20,
        peopleEnabled: true,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 4,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        name: 'Εσωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '6-8 άτομα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.BED
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        name: 'Έξωτερικός χώρος',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '6-9 άτομα',
                                minPeople: 6,
                                maxPeople: 9,
                                minPrice: 0,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        name: 'Ταράτσα',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '9 άτομα',
                                minPeople: 9,
                                maxPeople: 9,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.TABLE
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '6 άτομα',
                                minPeople: 6,
                                maxPeople: 6,
                                minPrice: 60,
                                seatName: BarSeatsNameEnum.SUNBEDS
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        name: 'Αλχημιστής Αυλή',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '2-3 άτομα',
                                minPeople: 5,
                                maxPeople: 5,
                                minPrice: 30,
                                seatName: BarSeatsNameEnum.POUF
                            }
                        ]
                    }
                ]
            }
        },
        info: {
            about: 'Ο μύλος υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        barSeats: {
            maxSeats: 2,
            barSeatsInfo: [
                {
                    id: 1,
                    name: 'VIP',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b4',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 0,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b5',
                            people: '6-9 άτομα',
                            minPeople: 6,
                            maxPeople: 9,
                            minPrice: 120,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b6',
                            people: '9 άτομα',
                            minPeople: 9,
                            maxPeople: 9,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                },
                {
                    id: 2,
                    name: 'Κεντρική Αίθουσα',
                    barSeatsInfoDetails: [
                        {
                            infoId: 'b1',
                            people: '6 άτομα',
                            minPeople: 6,
                            maxPeople: 6,
                            minPrice: 60,
                            seatName: BarSeatsNameEnum.SOFA
                        },
                        {
                            infoId: 'b2',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 80,
                            seatName: BarSeatsNameEnum.TABLE
                        },
                        {
                            infoId: 'b3',
                            people: '6-8 άτομα',
                            minPeople: 6,
                            maxPeople: 8,
                            minPrice: 90,
                            seatName: BarSeatsNameEnum.TABLE
                        }
                    ]
                }
            ]
        },
        participationPoints: true,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Κώστα Βάρναλη 67',
            city: 'Πετρούπολη',
            postalCode: '13123',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 1),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 29),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 9,
                        price: 100,
                        description: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
  
  
                    },
                ],
                musics: [
                    {
                        id: 1,
                        name: 'Mainstream Ελληνικα'
                    },
                    {
                        id: 2,
                        name: 'Λαικα'
                    },
                    {
                        id: 3,
                        name: 'Τσιφτετέλια'
                    }
                ] ,
                people: 0,
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '00'
                    },
                    {
                        hours: '12',
                        minutes: '30'
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 30),
                isOpen: true,
                hasEvent: true,
                deals: [
                    {
                        id: 1,
                        maxPeople: 10,
                        price: 90,
                        description: 'Στα 10 coctail δώρο μία γύρα σφηνάκια',
  
  
                    }
                ],
                event: {
                    eventName: 'Jazz βραδια',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [
                    {
                        id: 1,
                        name: 'Jazz'
                    }
                ] ,
                people: 0, //st bar epeidi einai ana thesi den tha fainetai kapou i timi ana atomo
                price: 0,
                dayTimes: [
                    {
                        hours: '22',
                        minutes: '00'
                    },
                    {
                        hours: '22',
                        minutes: '30'
                    },
                    {
                        hours: '23',
                        minutes: '00'
                    },
                    {
                        hours: '23',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '30'
                    },
                    {
                        hours: '0',
                        minutes: '00'
                    }
                ]
            }
        ]
    },
    {
        id: 14,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        name: 'Voodoo Live stage only Floor',
        attachmentId: IMAGE_4,
        bannerId: BANNER,
        stars: 4.5,
        starsCount: 2345,
        storeOpen: true,
        maxPeople: 18,
        peopleEnabled: false,
        floorPlanEnabled: true,
        floorPlan: {
            maxSeats: 3,
            plan: SVGTEST,
            seats: {
                seatsNumber: 44,
                seatsInfo: [
                    {
                        id: 'g1',
                        seatInfoDetails: [
                            {
                                infoId: 'g1_info_1',
                                people: '4-6 ατόμα',
                                minPeople: 4,
                                maxPeople: 6,
                                minPrice: 300
                            }
                        ]
                    },
                    {
                        id: 'g2',
                        seatInfoDetails: [
                            {
                                infoId: 'g2_info_1',
                                people: '5-6 ατόμα',
                                minPeople: 5,
                                maxPeople: 6,
                                minPrice: 350
                            }
                        ]
                    },
                    {
                        id: 'g3',
                        seatInfoDetails: [
                            {
                                infoId: 'g3_info_1',
                                people: '3-6 ατόμα',
                                minPeople: 3,
                                maxPeople: 6,
                                minPrice: 520,
                            },
                            {
                                infoId: 'g3_info_2',
                                people: '5-8 ατόμα',
                                minPeople: 5,
                                maxPeople: 8,
                                minPrice: 550,
                            }
                        ]
                    },
                    {
                        id: 'g4',
                        seatInfoDetails: [
                            {
                                infoId: 'g4_info_1',
                                people: '6-8 ατόμα',
                                minPeople: 6,
                                maxPeople: 8,
                                minPrice: 551
                            }
                        ]
                    }
                ]
            }
        },
        info: {
            about: 'Το Voodoo υπάρχει εδω και 15 χρόνια \n\nΕιναι ενα στολιδι για την πολη μας και με την καινουργια του ανακαινηση θα σας κανει να περασετε ακομη πιο ομορφα',
            terms: 'Το μαγαζί έχει ενδυματολογικούς περιορισμούς. \n\nΑπαγορευονται οι παντοφλες, οι φορμες, τα σορτσακια και οτι δεν συναυδει με βραδινη ενδυμασία. \n\nΤο μαγαζί εχει δικαιωμα αν δεν παρευρεθειτε μεσα στα επομενα 30 λεπτα απο την ωρα της κρατησης σας, να την απελευθερωσει και να δωσει την θεση αλλου.',
            phone: ['2104903456', '2109485302', '2119458305'],
            facebook: 'facebook',
            instagram: 'instagram'
        },
        participationPoints: false,
        reviewsDetail: [
            {
                stars: 5,
                type: DetailTypeEnum.entairainment
            },
            {
                stars: 3.8,
                type: DetailTypeEnum.service
            },
            {
                stars: 4.7,
                type: DetailTypeEnum.place
            },
            {
                stars: 3.2,
                type: DetailTypeEnum.quality
            }
        ],
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        weeklySchedule: [
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 9),
                isOpen: true,
                hasEvent: true,
                deals: [],
                event: {
                    eventName: 'Jazz βραδια',
                    eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
                    eventImg: LOGO_IMAGE
                },
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '23',
                        minutes: '00',
                    },
                    {
                        hours: '23',
                        minutes: '30',
                    },
                    {
                        hours: '0',
                        minutes: '00',
                    },
                    {
                        hours: '0',
                        minutes: '30',
                    },
                    {
                        hours: '1',
                        minutes: '00',
                    },
                    {
                        hours: '1',
                        minutes: '30',
                    },
                    {
                        hours: '2',
                        minutes: '00',
                    },
                    {
                        hours: '2',
                        minutes: '30',
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 10),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [],
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '23',
                        minutes: '00',
                    },
                    {
                        hours: '23',
                        minutes: '30',
                    },
                    {
                        hours: '0',
                        minutes: '00',
                    },
                    {
                        hours: '0',
                        minutes: '30',
                    },
                    {
                        hours: '1',
                        minutes: '00',
                    },
                    {
                        hours: '1',
                        minutes: '30',
                    },
                    {
                        hours: '2',
                        minutes: '00',
                    },
                    {
                        hours: '2',
                        minutes: '30',
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 22),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 6,
                        price: 400,
                        description: 'Με 3 μπουκάλια δώρο μία κανάτα',
  
                    },
                ],
                musics: [] ,
                people: 4,
                price: 100,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '23',
                        minutes: '00',
                    },
                    {
                        hours: '23',
                        minutes: '30',
                    },
                    {
                        hours: '0',
                        minutes: '00',
                    },
                    {
                        hours: '0',
                        minutes: '30',
                    },
                    {
                        hours: '1',
                        minutes: '00',
                    },
                    {
                        hours: '1',
                        minutes: '30',
                    },
                    {
                        hours: '2',
                        minutes: '00',
                    },
                    {
                        hours: '2',
                        minutes: '30',
                    },
                ]
            },
            {
                workingHours: '21:00 - 03:00',
                day: new Date(2022, todayMonth, 19),
                isOpen: true,
                hasEvent: false,
                event: null,
                deals: [
                    {
                        id: 1,
                        maxPeople: 12,
                        price: 500,
                        description: 'Με 4 μπουκάλια δώρο 2 κανάτες',
  
                    },
                    {
                        id: 2,
                        maxPeople: 8,
                        price: 250,
                        description: 'Με 2 μπουκάλια δώρο μία μπασκέτα γαρύφαλλα',
  
                    }
                ],
                musics: [] ,
                people: 6,
                price: 190,
                dayTimes: [
                    {
                        hours: '21',
                        minutes: '00',
                    },
                    {
                        hours: '21',
                        minutes: '30',
                    },
                    {
                        hours: '23',
                        minutes: '00',
                    },
                    {
                        hours: '23',
                        minutes: '30',
                    },
                    {
                        hours: '0',
                        minutes: '00',
                    },
                    {
                        hours: '0',
                        minutes: '30',
                    },
                    {
                        hours: '1',
                        minutes: '00',
                    },
                    {
                        hours: '1',
                        minutes: '30',
                    },
                    {
                        hours: '2',
                        minutes: '00',
                    },
                    {
                        hours: '2',
                        minutes: '30',
                    },
                ]
            }
        ]
    },
];

export let mockRecentReservations: RecentReservations[] = [
    {
        id: 1,
        name: 'Mylos',
        storeAttachmentId: 1,
        storeId: 1
    },
    {
        id: 2,
        name: 'Voodoo',
        storeAttachmentId: 2,
        storeId: 2
    }
];

export let ReservationsValidMock: Reservations[] = [

  {
      id: 2,
      reservationNumber: '49fks99dk4',
      dealId: 0,
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Πετρούπολη',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: '',
      storeId: 2,
      couponcode: '',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 10,
      phone: '6930434567',
      pointsburned: 0,
      price: 82.1,
      bottles: 2,
      storeName: 'Jojo with both',
      storeType: StoreTypeIdEnum.CLUBS,
      wishDate: new Date(2022, 5, 22, 1, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: false
  },
  {
      id: 3,
      dealId: 1,
      reservationNumber: '3234dsfdd',
      dealDescription: '1 μεγαλη ποικιλία 1 ορεκτικό και 2 λίτρα κρασί',
      cancelled: false,
      address: {
          address: 'Αδελφών Πιερράκου 50',
          city: 'Ζωγράφου',
          postalCode: '157 71',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: 'Please this is our first time in your store so we want to have a good position',
      storeId: 3,
      couponcode: '',
      discount: '0',
      fullname: 'Επαμεινώνδας Θεοδωρόπουλος',
      people: 10,
      phone: '69123534567',
      pointsburned: 0,
      price: 100,
      bottles: 0,
      storeName: 'Ηλύσια Πεδία',
      storeType: StoreTypeIdEnum.RAKADIKA,
      wishDate: new Date(2022, 5, 25, 21, 30),
      storeAttachmentId: 9,
      storeBannerId: 10,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: true
      // storeOpen: true
  },
  {
      id: 4,
      dealId: 0,
      reservationNumber: '23423gdf4',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Γκάζι',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: 'Ηταν πολύ ωραία η βραδιά',
      storeId: 4,
      couponcode: '95jf93',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 0,
      phone: '69345306367',
      pointsburned: 0,
      price: 240,
      bottles: 0,
      storeName: 'Voodoo Live Stage',
      storeType: StoreTypeIdEnum.LIVESTAGES,
      wishDate: new Date(2022, 5, 22, 1, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: {
          studentPass: false,
          selectedSeatsInfo: [
              {
                  id: 'g1',
                  infoId: 'g1_info_1',
                  people: '4-6 ατόμα',
                  minPeople: 4,
                  maxPeople: 6,
                  minPrice: 300
              }
          ]
      },
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 5,
      dealId: 0,
      reservationNumber: '34534fecdd',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Πετρούπολη',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: 'Παρακαλω η θεσεις να εχυν προσβαση για αναπηρικα καροτσακια',
      storeId: 5,
      couponcode: '95jf93',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 10,
      phone: '6934473567',
      pointsburned: 0,
      price: 240,
      bottles: 2,
      storeName: 'Αλχημιστης',
      storeType: StoreTypeIdEnum.BARS,
      wishDate: new Date(2022, 5, 24, 12, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: {
          selectedBarSeatsInfo: [
              {
                  id: 1,
                  name: 'Εσωτερικός χώρος',
                  barSeatsInfoDetails: [
                      {
                          infoId: 'b5',
                          people: '6-8 άτομα',
                          minPeople: 6,
                          maxPeople: 8,
                          minPrice: 0,
                          seatName: BarSeatsNameEnum.BARSEAT
                      }
                  ]
              },
              {
                  id: 3,
                  name: 'Ταράτσα',
                  barSeatsInfoDetails: [
                      {
                          infoId: 'b7',
                          people: '3 άτομα',
                          minPeople: 8,
                          maxPeople: 8,
                          minPrice: 0,
                          seatName: BarSeatsNameEnum.STAND
                      },
                  ]
              },
              {
                  id: 4,
                  name: 'Αλχημιστής Αυλή',
                  barSeatsInfoDetails: [
                      {
                          infoId: 'b10',
                          people: '8 άτομα',
                          minPeople: 8,
                          maxPeople: 8,
                          minPrice: 80,
                          seatName: BarSeatsNameEnum.TABLE
                      }
                  ]
              }
          ]
      },
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 6,
      dealId: 0,
      reservationNumber: '04ofkds09f',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Αδελφών Πιερράκου 50',
          city: 'Ζωγράφου',
          postalCode: '157 71',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: '',
      storeId: 7,
      couponcode: '',
      discount: '0',
      fullname: 'Επαμεινώνδας Αγονιακ',
      people: 8,
      phone: '6903784567',
      pointsburned: 0,
      price: 0,
      bottles: 0,
      storeName: 'Αλχημιστής with Plan',
      storeType: StoreTypeIdEnum.BARS,
      wishDate: new Date(2022, 5, 24, 22, 30),
      storeAttachmentId: 9,
      storeBannerId: 10,
      pointswon: 250,
      reservationSeatsInfo: {
          studentPass: false,
          selectedSeatsInfo: [
              {
                  id: 'g2',
                  infoId: 'g2_info_1',
                  people: '5-6 ατόμα',
                  minPeople: 5,
                  maxPeople: 6,
                  minPrice: 350,
                  seatName: BarSeatsNameEnum.SUNBEDS
              }
          ]
      },
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 7,
      dealId: 0,
      reservationNumber: 'anmssd943',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Αδελφών Πιερράκου 50',
          city: 'Ζωγράφου',
          postalCode: '157 71',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: '',
      storeId: 3,
      couponcode: '',
      discount: '10',
      fullname: 'Επαμεινώνδας Ψηστης',
      people: 8,
      phone: '69454534567',
      pointsburned: 0,
      price: 10,
      bottles: 0,
      storeName: 'Ηλύσια Πεδία 2 no deal',
      storeType: StoreTypeIdEnum.RAKADIKA,
      wishDate: new Date(2022, 5, 25, 21, 30),
      storeAttachmentId: 9,
      storeBannerId: 10,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 8,
      dealId: 0,
      reservationNumber: '94llfjs94',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Αδελφών Πιερράκου 50',
          city: 'Ζωγράφου',
          postalCode: '157 71',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: '',
      storeId: 3,
      couponcode: '',
      discount: '10',
      fullname: 'Επαμεινώνδας εκατομμυριούχος',
      people: 8,
      phone: '6934505567',
      pointsburned: 0,
      price: 0,
      bottles: 0,
      storeName: 'Ηλύσια Πεδία 3 no deal test review',
      storeType: StoreTypeIdEnum.RAKADIKA,
      wishDate: new Date(2022, 0, 25, 21, 30),
      storeAttachmentId: 9,
      storeBannerId: 10,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 9,
      dealId: 0,
      reservationNumber: '0494ifjasadf34',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Γκάζι',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: 'Ηταν πολύ ωραία η βραδιά',
      storeId: 6,
      couponcode: '95jf93',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 0,
      phone: '6934531237',
      pointsburned: 0,
      price: 240,
      bottles: 0,
      storeName: 'Club with Plan',
      storeType: StoreTypeIdEnum.CLUBS,
      wishDate: new Date(2022, 5, 25, 0, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: {
          studentPass: false,
          selectedSeatsInfo: [
              {
                  id: 'g2',
                  infoId: 'g2_info_1',
                  people: '5-6 ατόμα',
                  minPeople: 5,
                  maxPeople: 6,
                  minPrice: 350
              }
          ]
      },
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 10,
      dealId: 0,
      reservationNumber: '04kfad94',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Φάληρο',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: 'Παρακαλω επειδη εχουμε ανθρωπο με αναπηρικο καροτσακι να μην ειναι σε καποιο σκαλι πανω το τραπεζι',
      storeId: 9,
      couponcode: '',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 0,
      phone: '6934534093',
      pointsburned: 0,
      price: 0,
      bottles: 0,
      storeName: 'Bolivar with both as club -> plan',
      storeType: StoreTypeIdEnum.BAR_CLUBS,
      wishDate: new Date(2022, 5, 25, 0, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: {
          studentPass: false,
          selectedSeatsInfo: [
              {
                  id: 'g1',
                  infoId: 'g1_info_1',
                  people: '4-6 ατόμα',
                  minPeople: 4,
                  maxPeople: 6,
                  minPrice: 300
              }
          ]
      },
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 11,
      dealId: 0,
      reservationNumber: 'aals0948k',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Φάληρο',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: 'Παρακαλω επειδη εχουμε ανθρωπο με αναπηρικο καροτσακι να μην ειναι σε καποιο σκαλι πανω το τραπεζι',
      storeId: 10,
      couponcode: '',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 8,
      phone: '6912349567',
      pointsburned: 0,
      price: 160,
      bottles: 2,
      storeName: 'Bolivar that is only club',
      storeType: StoreTypeIdEnum.BAR_CLUBS,
      wishDate: new Date(2022, 5, 25, 0, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 12,
      dealId: 0,
      reservationNumber: '040jfjs9d9',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Πετρούπολη',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: '',
      storeId: 11,
      couponcode: '',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 8,
      phone: '6934846767',
      pointsburned: 0,
      price: 190,
      bottles: 2,
      storeName: 'Voodoo Live stage Regular as club',
      storeType: StoreTypeIdEnum.LIVESTAGES,
      wishDate: new Date(2022, 5, 15, 0, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 13,
      dealId: 0,
      reservationNumber: '123jd9d89',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Φάληρο',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: 'Παρακαλω επειδη εχουμε ανθρωπο με αναπηρικο καροτσακι να μην ειναι σε καποιο σκαλι πανω το τραπεζι',
      storeId: 9,
      couponcode: '',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 12,
      phone: '6933214567',
      pointsburned: 0,
      price: 400,
      bottles: 3,
      storeName: 'Bolivar with both as club -> club',
      storeType: StoreTypeIdEnum.BAR_CLUBS,
      wishDate: new Date(2022, 5, 25, 0, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 14,
      dealId: 0,
      reservationNumber: '349fif9',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Αδελφών Πιερράκου 50',
          city: 'Ζωγράφου',
          postalCode: '157 71',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: '',
      storeId: 8,
      couponcode: '',
      discount: '0',
      fullname: 'Επαμεινώνδας Τρελός',
      people: 8,
      phone: '6932346567',
      pointsburned: 0,
      price: 0,
      bottles: 0,
      storeName: 'Αλχημιστής with Both -> Plan',
      storeType: StoreTypeIdEnum.BARS,
      wishDate: new Date(2022, 5, 24, 22, 30),
      storeAttachmentId: 9,
      storeBannerId: 10,
      pointswon: 250,
      reservationSeatsInfo: {
          studentPass: false,
          selectedSeatsInfo: [
              {
                  id: 'g2',
                  infoId: 'g2_info_1',
                  people: '5-6 ατόμα',
                  minPeople: 5,
                  maxPeople: 6,
                  minPrice: 350,
                  seatName: BarSeatsNameEnum.SUNBEDS
              }
          ]
      },
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 15,
      dealId: 0,
      reservationNumber: '49fjvnxma',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Αδελφών Πιερράκου 50',
          city: 'Ζωγράφου',
          postalCode: '157 71',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: '',
      storeId: 8,
      couponcode: '',
      discount: '0',
      fullname: 'Επαμεινώνδας Άντε Γειά',
      people: 8,
      phone: '6934102967',
      pointsburned: 0,
      price: 0,
      bottles: 0,
      storeName: 'Αλχημιστής with Both -> Bar',
      storeType: StoreTypeIdEnum.BARS,
      wishDate: new Date(2022, 5, 24, 22, 30),
      storeAttachmentId: 9,
      storeBannerId: 10,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: {
          selectedBarSeatsInfo: [
              {
                  id: 1,
                  name: 'Εσωτερικός χώρος',
                  barSeatsInfoDetails: [
                      {
                          infoId: 'b5',
                          people: '6-9 άτομα',
                          minPeople: 6,
                          maxPeople: 9,
                          minPrice: 0,
                          seatName: BarSeatsNameEnum.BARSEAT
                      }
                  ]
              },
              {
                  id: 3,
                  name: 'Ταράτσα',
                  barSeatsInfoDetails: [
                      {
                          infoId: 'b7',
                          people: '3 άτομα',
                          minPeople: 3,
                          maxPeople: 3,
                          minPrice: 0,
                          seatName: BarSeatsNameEnum.STAND
                      },
                  ]
              },
              {
                  id: 4,
                  name: 'Αλχημιστής Αυλή',
                  barSeatsInfoDetails: [
                      {
                          infoId: 'b10',
                          people: '8 άτομα',
                          minPeople: 8,
                          maxPeople: 8,
                          minPrice: 80,
                          seatName: BarSeatsNameEnum.TABLE
                      }
                  ]
              }
          ]
      },
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 16,
      dealId: 0,
      reservationNumber: 'qaxmvr948',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Γκάζι',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: 'Ηταν πολύ ωραία η βραδιά',
      storeId: 4,
      couponcode: '95jf93',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 6,
      phone: '6934578967',
      pointsburned: 0,
      price: 100,
      bottles: 2,
      storeName: 'Voodoo Live Stage',
      storeType: StoreTypeIdEnum.LIVESTAGES,
      wishDate: new Date(2022, 5, 22, 1, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 17,
      dealId: 1,
      reservationNumber: '123jdnmv9d',
      dealDescription: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
      cancelled: false,
      address: {
          address: 'Αδελφών Πιερράκου 50',
          city: 'Ζωγράφου',
          postalCode: '157 71',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: '',
      storeId: 8,
      couponcode: '',
      discount: '0',
      fullname: 'Επαμεινώνδας Και που είσαι',
      people: 8,
      phone: '6936758567',
      pointsburned: 0,
      price: 0,
      bottles: 0,
      storeName: 'Αλχημιστής with Both -> Bar',
      storeType: StoreTypeIdEnum.BARS,
      wishDate: new Date(2022, 5, 24, 22, 30),
      storeAttachmentId: 9,
      storeBannerId: 10,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: {
          selectedBarSeatsInfo: [
              {
                  id: 1,
                  name: 'Εσωτερικός χώρος',
                  barSeatsInfoDetails: [
                      {
                          infoId: 'b5',
                          people: '6-9 άτομα',
                          minPeople: 6,
                          maxPeople: 9,
                          minPrice: 0,
                          seatName: BarSeatsNameEnum.BARSEAT
                      }
                  ]
              }
          ]
      },
      confirmed: true,
      noShow: false
      // storeOpen: true
  },
  {
      id: 18,
      dealId: 1,
      reservationNumber: '12sdfvg9',
      dealDescription: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχιαΣτα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχιαΣτα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχιαΣτα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Πετρούπολη',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: '',
      storeId: 2,
      couponcode: '',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 10,
      phone: '6934509127',
      pointsburned: 0,
      price: 240,
      bottles: 5,
      storeName: 'Jojo with both',
      storeType: StoreTypeIdEnum.CLUBS,
      wishDate: new Date(2022, 5, 22, 1, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: true
      // storeOpen: false
  },
  {
      id: 19,
      dealId: 0,
      reservationNumber: '934848fjfj',
      dealDescription: null,
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Πετρούπολη',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: 'Παρακαλω η θεσεις να εχυν προσβαση για αναπηρικα καροτσακια',
      storeId: 12,
      couponcode: '95jf93',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 10,
      phone: '6934957462',
      pointsburned: 0,
      price: 240,
      bottles: 2,
      storeName: 'Μυλος αλα Bar',
      storeType: StoreTypeIdEnum.BARS,
      wishDate: new Date(2022, 5, 24, 12, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: {
          selectedBarSeatsInfo: [
              {
                  id: 1,
                  name: 'VIP',
                  barSeatsInfoDetails: [
                      {
                          infoId: 'b5',
                          people: '6-9 άτομα',
                          minPeople: 6,
                          maxPeople: 9,
                          minPrice: 120,
                          seatName: BarSeatsNameEnum.TABLE
                      }
                  ]
              },
              {
                  id: 2,
                  name: 'Κεντρική Αίθουσα',
                  barSeatsInfoDetails: [
                      {
                          infoId: 'b3',
                          people: '6-8 άτομα',
                          minPeople: 6,
                          maxPeople: 8,
                          minPrice: 90,
                          seatName: BarSeatsNameEnum.TABLE
                      }
                  ]
              }
          ]
      },
      confirmed: true,
      noShow: true
      // storeOpen: true
  },
  {
      id: 20,
      dealId: 1,
      reservationNumber: '12asd45fv56',
      dealDescription: 'Στο 1 μπουκάλι δώρο μία γύρα σφηνάκια',
      cancelled: false,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Πετρούπολη',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: 'Παρακαλω η θεσεις να εχυν προσβαση για αναπηρικα καροτσακια',
      storeId: 12,
      couponcode: '95jf93',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 10,
      phone: '69172839409',
      pointsburned: 0,
      price: 240,
      bottles: 2,
      storeName: 'Μυλος αλα Bar',
      storeType: StoreTypeIdEnum.BARS,
      wishDate: new Date(2022, 5, 24, 12, 30),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 250,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: {
          selectedBarSeatsInfo: [
              {
                  id: 1,
                  name: 'VIP',
                  barSeatsInfoDetails: [
                      {
                          infoId: 'b5',
                          people: '6-9 άτομα',
                          minPeople: 6,
                          maxPeople: 9,
                          minPrice: 100,
                          seatName: BarSeatsNameEnum.TABLE
                      }
                  ]
              }
          ]
      },
      confirmed: true,
      noShow: true
      // storeOpen: true
  },
];

export let ReservationsCancelMock: Reservations[] = [
  {
      id: 220,
      dealId: 1,
      reservationNumber: '777544dfdgf',
      dealDescription: 'Στα 5 μπουκάλια δώρο 2 μπασκέτες υποβρύχια',
      cancelled: true,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Πετρούπολη',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: '',
      storeId: 1,
      couponcode: '',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 8,
      phone: '6949586767',
      pointsburned: 0,
      price: 140,
      bottles: 2,
      storeName: 'Mylos-1 - Canceled',
      storeType: 1,
      wishDate: new Date('2021-06-28T23:30:00'),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 0,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: null,
      confirmed: true,
      noShow: true
      // storeOpen: true
  },
  {
      id: 210,
      dealId: 1,
      reservationNumber: '34534fgf534',
      dealDescription: 'Μενού με 1 μεγάλη ποικιλία και 2 λιτρά κρασί',
      cancelled: true,
      address: {
          address: 'Κώστα Βάρναλη 67',
          city: 'Πετρούπολη',
          postalCode: '13123',
          coordinates: {
              lat: 38.041344903423834,
              lon: 23.688295746809814
          }
      },
      comment: '',
      storeId: 1,
      couponcode: '',
      discount: '',
      fullname: 'Epameinondas Theodoropoulos',
      people: 10,
      phone: '6943534567',
      pointsburned: 0,
      price: 140,
      bottles: 2,
      storeName: 'Mylos-2 - Canceled',
      storeType: 1,
      wishDate: new Date('2021-06-21'),
      storeAttachmentId: 1,
      storeBannerId: 1,
      pointswon: 0,
      reservationSeatsInfo: null,
      reservationBarSeatsInfo: null,
      confirmed: false,
      noShow: false
      // storeOpen: true
  },
    {
        id: 3,
        address: {
            address: 'Αδελφών Πιερράκου 50',
            city: 'Ζωγράφου',
            postalCode: '157 71',
            coordinates: {
                lat: 38.041344903423834,
                lon: 23.688295746809814
            }
        },
        reservationNumber: '3453wdfgf534',
        dealDescription: '',
        cancelled: true,
        comment: '',
        storeId: 3,
        couponcode: '',
        discount: '10',
        fullname: 'Επαμεινώνδας Μάστορας',
        people: 8,
        phone: '6934761567',
        pointsburned: 0,
        price: 20,
        bottles: 0,
        storeName: 'Ηλύσια Πεδία - Canceled',
        storeType: 2,
        wishDate: new Date('2021-06-20T19:30:00'),
        storeAttachmentId: 9,
        storeBannerId: 10,
        pointswon: 0,
        reservationSeatsInfo: null,
        reservationBarSeatsInfo: null,
        confirmed: false,
        dealId: 0,
        noShow: false

    },
//     {
//         id: 4,
//         address: {
//             address: 'Κώστα Βάρναλη 67',
//             city: 'Πετρούπολη',
//             postalCode: '13123'
//         },
//         comment: '',
//         storeId: 4,
//         couponcode: '',
//         discount: '',
//         fullname: 'Epameinondas Theodoropoulos',
//         people: 10,
//         phone: '6934534567',
//         pointsburned: 0,
//         price: 240,
//         ,
//         storeName: 'Mpouzoukia-4 - Canceled',
//         storeType: 3,
//         wishDate: new Date('2021-06-20'),
//         storeAttachmentId: 1,
//         storeBannerId: 1,
      // pointswon: 0
//     },
];

export let ExistingReview: ReviewResp[] = [
  {
      header: {
          storeId:  4,
          reservationId: 4,
          comment: 'Πολυ ωραιο μερος και δεν το περιμενα',
          createdate:new Date('2022-11-20') ,
          averageStars: 4.5,
          firstName: 'Nondas'
      },
      detail: [
          {
              stars: 4,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  3,
          reservationId: 3,
          comment: 'Πολυ ωραιο μερος. Ο Θανος που ειναι ο ιδιοκτητης ηταν παρα πολυ ευγενικος και εξυπηρετικος. Χρειαστικαμε αλλο ενα τραπεζι τελικα γιατι ηρθαν μετα κατι φιλοι μας και μας βοηθησε αμεσως. Το φαγητο εξαιρετικο',
          createdate:new Date('2022-11-20') ,
          averageStars: 4.5,
          firstName: 'Nondas 1'
      },
      detail: [
          {
              stars: 4,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  }
];

export let USER_REVIEWS: ReviewResp[] = [
  {
      header: {
          storeId:  4,
          reservationId: 4,
          comment: 'Πολυ ωραιο μερος. Ηταν μια ωραια βραδια και ευχαριστηθηκαμε παρα πολυ την μουσικη αλλα και τα κερασματα απο το μαγαζι.',
          createdate: new Date('2022-11-20') ,
          averageStars: 4.5,
          firstName: 'Nondas 2'
      },
      detail: [
          {
              stars: 4,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 2',
          createdate: new Date('2022-11-20') ,
          averageStars: 3.6,
          firstName: 'Nondas 3'
      },
      detail: [
          {
              stars: 3,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 3,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  2,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-11-20') ,
          averageStars: 3.8,
          firstName: 'Nondas 4'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
];

export let USER_REVIEWS_SPESIFIC_STORE: ReviewResp[] = [
  {
      header: {
          storeId:  1,
          reservationId: 4,
          comment: 'Πολυ ωραιο μερος. Ηταν μια ωραια βραδια και ευχαριστηθηκαμε παρα πολυ την μουσικη αλλα και τα κερασματα απο το μαγαζι.',
          createdate: new Date('2022-11-20') ,
          averageStars: 4.5,
          firstName: 'Nondas 5'
      },
      detail: [
          {
              stars: 4,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 2',
          createdate: new Date('2022-11-21') ,
          averageStars: 3.6,
          firstName: 'Nondas 6'
      },
      detail: [
          {
              stars: 3,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 3,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-11-20') ,
          averageStars: 3.8,
          firstName: 'Nondas 7'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-11-22') ,
          averageStars: 3.8,
          firstName: 'Nondas 60'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-11-23') ,
          averageStars: 3.8,
          firstName: 'Nondas 61'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-11-24') ,
          averageStars: 3.8,
          firstName: 'Nondas 62'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-11-25') ,
          averageStars: 3.8,
          firstName: 'Nondas 63'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-11-26') ,
          averageStars: 3.8,
          firstName: 'Nondas 64'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-11-27') ,
          averageStars: 3.8,
          firstName: 'Nondas 65'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-11-28') ,
          averageStars: 3.8,
          firstName: 'Nondas 66'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-11-29') ,
          averageStars: 3.8,
          firstName: 'Nondas 67'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-11-30') ,
          averageStars: 3.8,
          firstName: 'Nondas 68'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-12-2') ,
          averageStars: 3.8,
          firstName: 'Nondas 69'
      },
      detail: [
        {
            stars: 2,
            type: DetailTypeEnum.entairainment
        },
        {
            stars: 5,
            type: DetailTypeEnum.place
        },
        {
            stars: 4,
            type: DetailTypeEnum.service
        },
        {
            stars: 3,
            type: DetailTypeEnum.quality
        }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-12-3') ,
          averageStars: 3.8,
          firstName: 'Nondas 7'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
  {
      header: {
          storeId:  1,
          reservationId: 2,
          comment: 'Πολυ ωραιο μερος 3',
          createdate: new Date('2022-12-4') ,
          averageStars: 3.8,
          firstName: 'Nondas 70'
      },
      detail: [
          {
              stars: 2,
              type: DetailTypeEnum.entairainment
          },
          {
              stars: 5,
              type: DetailTypeEnum.place
          },
          {
              stars: 4,
              type: DetailTypeEnum.service
          },
          {
              stars: 3,
              type: DetailTypeEnum.quality
          }
      ]
  },
];

export let UserReviewReservationArray: ReviewReservationResp[] = [
  {
      review: {
          header: {
              storeId: 4,
              averageStars: 4.5,
              comment: 'Πολυ ωραιο μερος 1. Πολυ ωραιο μερος. Ηταν μια ωραια βραδια και ευχαριστηθηκαμε παρα πολυ την μουσικη αλλα και τα κερασματα απο το μαγαζι.',
              createdate: new Date('2022-11-20'),
              reservationId: 4,
              firstName: 'Nondas 8'
          },
          detail: [
              {
                  stars: 4,
                  type: DetailTypeEnum.entairainment
              },
              {
                  stars: 5,
                  type: DetailTypeEnum.place
              },
              {
                  stars: 4,
                  type: DetailTypeEnum.service
              },
              {
                  stars: 3,
                  type: DetailTypeEnum.quality
              }
          ]
      },
      reservation: {
          // cancelled: false,
          address: {
              address: 'Κώστα Βάρναλη 67',
              city: 'Πετρούπολη',
              postalCode: '13123',
              coordinates: {
                  lat: 38.041344903423834,
                  lon: 23.688295746809814
              }
          },
          // comment: '',
          storeId: 4,
          // couponcode: '',
          // discount: '',
          // fullname: 'Epameinondas Theodoropoulos',
          // people: 10,
          // phone: '6934534567',
          // pointsburned: 0,
          // price: 240,
          // bottles: 2,
          storeName: 'Mpouzoukia-4 kai kapou allou',
          storeType: 3,
          // wishDate: new Date('2022-11-23'),
          storeAttachmentId: 1,
          storeBannerId: 1,
          // pointswon: 250,
          id: 4,
          // dealId: 1,
          // dealDescription: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
          // reservationSeatsInfo: {
          //     studentPass: false,
          //     selectedSeatsInfo: [
          //         {
          //             id: 'g1',
          //             infoId: 'g1_info_1',
          //             people: '4-6 ατόμα',
          //             minPeople: 4,
          //             maxPeople: 6,
          //             minPrice: 300
          //         },
          //         {
          //             id: 'g1',
          //             infoId: 'g1_info_2',
          //             people: '4-6 ατόμα',
          //             minPeople: 5,
          //             maxPeople: 8,
          //             minPrice: 400
          //         }
          //     ]
          // },
          // reservationBarSeatsInfo: null
      }
  },
  {
      review: {
          header: {
              storeId:  1,
              reservationId: 2,
              comment: 'Πολυ ωραιο μερος 2',
              createdate: new Date('2022-11-20') ,
              averageStars: 3.6,
              firstName: 'Nondas 9'
          },
          detail: [
              {
                  stars: 3,
                  type: DetailTypeEnum.entairainment
              },
              {
                  stars: 3,
                  type: DetailTypeEnum.place
              },
              {
                  stars: 4,
                  type: DetailTypeEnum.service
              },
              {
                  stars: 3,
                  type: DetailTypeEnum.quality
              }
          ]
      },
      reservation: {
          id: 2,
          // dealId: 1,
          // dealDescription: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
          // cancelled: false,
          address: {
              address: 'Κώστα Βάρναλη 67',
              city: 'Πετρούπολη',
              postalCode: '13123',
              coordinates: {
                  lat: 38.041344903423834,
                  lon: 23.688295746809814
              }
          },
          // comment: '',
          storeId: 2,
          // couponcode: '',
          // discount: '',
          // fullname: 'Epameinondas Theodoropoulos',
          // people: 10,
          // phone: '6934534567',
          // pointsburned: 0,
          // price: 140,
          // bottles: 2,
          storeName: 'Mylos-2',
          storeType: 1,
          // wishDate: new Date('2022-11-21'),
          storeAttachmentId: 1,
          storeBannerId: 1,
          // pointswon: 250,
          // reservationSeatsInfo: null,
          // reservationBarSeatsInfo: null
      }
  },
  {
      review: {
          header: {
              storeId:  2,
              reservationId: 2,
              comment: 'Πολυ ωραιο μερος 3',
              createdate: new Date('2022-11-20') ,
              averageStars: 3.8,
              firstName: 'Nondas 10'
          },
          detail: [
              {
                  stars: 2,
                  type: DetailTypeEnum.entairainment
              },
              {
                  stars: 5,
                  type: DetailTypeEnum.place
              },
              {
                  stars: 4,
                  type: DetailTypeEnum.service
              },
              {
                  stars: 3,
                  type: DetailTypeEnum.quality
              }
          ]
      },
      reservation: {
          id: 2,
          // dealId: 1,
          // dealDescription: 'Στα 3 μπουκάλια δώρο 1 μπασκέτα υποβρύχια',
          // cancelled: false,
          address: {
              address: 'Κώστα Βάρναλη 67',
              city: 'Πετρούπολη',
              postalCode: '13123',
              coordinates: {
                  lat: 38.041344903423834,
                  lon: 23.688295746809814
              }
          },
          // comment: '',
          storeId: 2,
          // couponcode: '',
          // discount: '',
          // fullname: 'Epameinondas Theodoropoulos',
          // people: 10,
          // phone: '6934534567',
          // pointsburned: 0,
          // price: 140,
          // bottles: 2,
          storeName: 'Mylos-2',
          storeType: 1,
          // wishDate: new Date('2022-11-21'),
          storeAttachmentId: 1,
          storeBannerId: 1,
          // pointswon: 250,
          // reservationSeatsInfo: null,
          // reservationBarSeatsInfo: null
      }
  },
];

// export let AvailabilityRakadikaStep2: Availability[] = [
//     {
//         availability: true,
//         date:
//     }
// ]

export let SearchListingStores: ListingStores[] = [
    {
        id: 1,
        name: 'Mylos',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 5,
        hasParties: false,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 61,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 2,
        name: 'Jojo',
        city: 'Αθήνα',
        stars: 2,
        starsCount: 7,
        hasParties: true,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 62,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: false,
        createDate: new Date(),
        online: true
    },
    {
        id: 3,
        name: 'Voodoo',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: true,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 63,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 4,
        name: 'Dirty Blonde',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 453,
        hasParties: false,
        hasDeals: false,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 64,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 5,
        name: 'Why Sleep',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 6787,
        hasParties: false,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 65,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: false,
        createDate: new Date(),
        online: true
    },
    {
        id: 6,
        name: 'Kolasi',
        city: 'Αθήνα',
        stars: 5,
        starsCount: 123,
        hasParties: true,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 66,
        minimumReservationPersons: 5,
        storeType: 1,
        isOpen: true,
        createDate: new Date(),
        online: true
    }
]

export let POINTS_CONFIGURATION: PointsConfiguration[] = [
    {
        storeId: 0,
        text: 'Πρώτη κράτηση',
        value: 300
    },
    // {
    //     storeId: 0,
    //     text: 'Επόμενες κρατήσεις',
    //     value: 250
    // },
    {
        storeId: 0,
        text: 'Κριτική',
        value: 20
    },
    {
        storeId: 3,
        text: 'Μπουζούκια',
        value: 250
    },
    {
        storeId: 1,
        text: 'Clubs',
        value: 150
    },
    {
        storeId: 5,
        text: 'Beach Bars',
        value: 150
    },
    {
        storeId: 4,
        text: 'Bars',
        value: 100
    },
    {
        storeId: 2,
        text: 'Ρακάδικα',
        value: 100
    },
    // {
    //     storeId: 1,
    //     text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
    //     value: 4000
    // },
    // {
    //     storeId: 1,
    //     text: 'Κερδίζετε 2 μπουκάλια',
    //     value: 3000
    // },
    // {
    //     storeId: 1,
    //     text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
    //     value: 2000
    // },
    // {
    //     storeId: 1,
    //     text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
    //     value: 1000
    // },
    // {
    //     storeId: 3,
    //     text: 'Κερδίζετε ένα απλό μπουκάλι της επιλογή σας',
    //     value: 4000
    // },
    // {
    //     storeId: 3,
    //     text: 'Κερδίζετε 2 γύρες σφηνάκια',
    //     value: 3000
    // },
    // {
    //     storeId: 3,
    //     text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
    //     value: 2000
    // },
    // {
    //     storeId: 3,
    //     text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
    //     value: 1000
    // },
    // {
    //     storeId: 2,
    //     text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
    //     value: 4000
    // },
    // {
    //     storeId: 2,
    //     text: 'Κερδίζετε 4 λίτρα κρασί της επιλογής σας',
    //     value: 3000
    // },
    // {
    //     storeId: 2,
    //     text: 'Έχετε δώρο μία ποικιλία μεγάλη',
    //     value: 2000
    // },
    // {
    //     storeId: 2,
    //     text: 'Έχετε έκπτωση 10€ στον λογαριασμό σας',
    //     value: 1000
    // },
];

export let POINTS_OFFERS: PointsConfiguration[] = [
    {
        storeId: 1,
        text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
        value: 4000
    },
    {
        storeId: 1,
        text: 'Κερδίζετε 2 μπουκάλια',
        value: 3000
    },
    {
        storeId: 1,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 1,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 2,
        text: 'Κερδίζετε 35% έκπτωση στον λογαριασμό σας',
        value: 4000
    },
    {
        storeId: 2,
        text: 'Κερδίζετε 1.5 μπουκάλια',
        value: 3000
    },
    {
        storeId: 2,
        text: 'Έχετε έκπτωση 22€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 2,
        text: 'Έχετε έκπτωση 12€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 3,
        text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
        value: 4000
    },
    {
        storeId: 3,
        text: 'Κερδίζετε 4 λίτρα κρασί της επιλογής σας',
        value: 3000
    },
    {
        storeId: 3,
        text: 'Έχετε δώρο μία ποικιλία μεγάλη',
        value: 2000
    },
    {
        storeId: 3,
        text: 'Έχετε έκπτωση 10€ στον λογαριασμό σας',
        value: 1000
    },
    // {
    //     storeId: 4,
    //     text: 'Κερδίζετε ένα απλό μπουκάλι της επιλογή σας',
    //     value: 4000
    // },
    // {
    //     storeId: 4,
    //     text: 'Κερδίζετε 2 γύρες σφηνάκια',
    //     value: 3000
    // },
    {
        storeId: 4,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 4,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
    {
        storeId: 5,
        text: 'Κερδίζετε 30% έκπτωση στον λογαριασμό σας',
        value: 4000
    },
    {
        storeId: 5,
        text: 'Κερδίζετε από 1 coctail ολη η παρέα',
        value: 3000
    },
    {
        storeId: 5,
        text: 'Κερδίζετε από 1 ποτό όλη η παρέα',
        value: 2000
    },
    {
        storeId: 5,
        text: 'Έχετε έκπτωση 10€ στον λογαριασμό σας',
        value: 1000
    },
    {
        storeId: 6,
        text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
        value: 2000
    },
    {
        storeId: 6,
        text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
        value: 1000
    },
];

export let POINTS_OFFERS_ADMIN: PointsConfigurationAdmin[] = [
  {
      id: 1,
      storeId: 1,
      text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
      value: 4000
  },
  {
      id: 143,
      storeId: 1,
      text: 'Κερδίζετε 2 μπουκάλια',
      value: 3000
  },
  {
      id: 134,
      storeId: 1,
      text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
      value: 2000
  },
  {
      id: 112,
      storeId: 1,
      text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
      value: 1000
  },
  {
      id: 111,
      storeId: 2,
      text: 'Κερδίζετε 35% έκπτωση στον λογαριασμό σας',
      value: 4000
  },
  {
      id: 2,
      storeId: 2,
      text: 'Κερδίζετε 1.5 μπουκάλια',
      value: 3000
  },
  {
      id: 3,
      storeId: 2,
      text: 'Έχετε έκπτωση 22€ στο μπουκάλι σας',
      value: 2000
  },
  {
      id: 4,
      storeId: 2,
      text: 'Έχετε έκπτωση 12€ στο μπουκάλι σας',
      value: 1000
  },
  {
      id: 5,
      storeId: 3,
      text: 'Κερδίζετε 40% έκπτωση στον λογαριασμό σας',
      value: 4000
  },
  {
      id: 6,
      storeId: 3,
      text: 'Κερδίζετε 4 λίτρα κρασί της επιλογής σας',
      value: 3000
  },
  {
      id: 7,
      storeId: 3,
      text: 'Έχετε δώρο μία ποικιλία μεγάλη',
      value: 2000
  },
  {
      id: 8,
      storeId: 3,
      text: 'Έχετε έκπτωση 10€ στον λογαριασμό σας',
      value: 1000
  },
  {
      id: 9,
      storeId: 4,
      text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
      value: 2000
  },
  {
      id: 10,
      storeId: 4,
      text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
      value: 1000
  },
  {
      id: 11,
      storeId: 5,
      text: 'Κερδίζετε 30% έκπτωση στον λογαριασμό σας',
      value: 4000
  },
  {
      id: 12,
      storeId: 5,
      text: 'Κερδίζετε από 1 coctail ολη η παρέα',
      value: 3000
  },
  {
      id: 13,
      storeId: 5,
      text: 'Κερδίζετε από 1 ποτό όλη η παρέα',
      value: 2000
  },
  {
      id: 14,
      storeId: 5,
      text: 'Έχετε έκπτωση 10€ στον λογαριασμό σας',
      value: 1000
  },
  {
      id: 15,
      storeId: 6,
      text: 'Έχετε έκπτωση 20€ στο μπουκάλι σας',
      value: 2000
  },
  {
      id: 16,
      storeId: 6,
      text: 'Έχετε έκπτωση 10€ στο μπουκάλι σας',
      value: 1000
  },
];

export let DetailTypes: DetailsType[] = [
    {
        code: DetailTypeEnum.entairainment,
        name:"Διασκέδαση",
        description:"Πώς πέρασες στο μαγαζί;",
    },
    {
        code: DetailTypeEnum.service,
        name:"Εξυπηρέτηση",
        description:"Πώς ήταν η εξυπηρέτηση που είχες;",
    },
    {
        code: DetailTypeEnum.place,
        name:"Χώρος",
        description:"Πόσο σου άρεσε ο χώρος;",
    },
    {
        code: DetailTypeEnum.quality,
        name:"Ποιότητα",
        description:"Πόσο καλή ήταν η ποιότητα των προιόντων;",
    }
];

export let StepDealsAvailability: DealsAvailability = {

    availability: ((Math.floor(Math.random() * 10) + 1) > 5) ? true : false,
    dayTimes: []
}

export let StepDealsAvailabilityRakadika: DealsAvailability = {
    availability: true,
    dayTimes: [
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '00',
            discount: '5'
        },
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '30',
            discount: '50'
        },
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '00',
            discount: '5'
        },
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '00',
            discount: '5'
        },
        {
            hours: '21',
            minutes: '30',
            discount: '10'
        },
        {
            hours: (Math.floor(Math.random() * 6) + 18).toString(),
            minutes: '00',
            discount: '0'
        }
    ]
}

//prepei na valoume stripe gia na ginete propliromi enos posou gia tis imeres typou (prwtoxronia, pasxa ktlp),

export let DETAILS: Details = {
    cancelationChangeReservation: "megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....",
    rulesOfStore: "rulesOfStorerulesOfStorerulesOf....StorerulesOfStorerulesOfStorerulesOfStorerul....esOfStorerulesOfStorerulesOfStorerulesOfStorerulesOfStore"
}

export let CITIES: CitiesListing = {
    currentCity: {
        id: 1,
        name: 'Αθήνα'
    },
    cities: [
        {
            id: 1,
            name: 'Αθήνα'
        },
        {
            id: 2,
            name: 'Θεσσαλονική'
        },
        {
            id: 3,
            name: 'Πάτρα'
        },
        {
            id: 4,
            name: 'Ιωάννινα'
        }
    ]
}

export let NEW_ENTRY_STORES: ListingStores[] = [
    {
        id: 1,
        name: 'Mylos',
        city: 'Πετρούπολη',
        stars: 4.9,
        starsCount: 1345,
        hasParties: true,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 70,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 3,
        name: 'Ηλύσια Πεδία',
        city: 'Ζωγράφου',
        stars: 4.5,
        starsCount: 2345,
        hasParties: true,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 10,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.RAKADIKA,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 2,
        name: 'Jojo',
        city: 'Αθήνα',
        stars: 2,
        starsCount: 7,
        hasParties: false,
        hasDeals: false,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 62,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.CLUBS,
        isOpen: false,
        createDate: new Date(),
        online: true
    },
    {
        id: 4,
        name: 'Voodoo Live Stage',
        city: 'Αθήνα',
        stars: 3.5,
        starsCount: 34,
        hasParties: false,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 100,
        minimumReservationPersons: 4,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 5,
        name: 'Αλχημιστής',
        city: 'Πετρούπολη',
        stars: 5,
        starsCount: 453,
        hasParties: false,
        hasDeals: true,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 64,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.BARS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    {
        id: 6,
        name: 'Αλχημιστής 2',
        city: 'Πετρούπολη 2',
        stars: 5,
        starsCount: 43,
        hasParties: false,
        hasDeals: false,
        attachmentId: LOGO_IMAGE,
        minimumReservationPrice: 64,
        minimumReservationPersons: 5,
        storeType: StoreTypeIdEnum.BARS,
        isOpen: true,
        createDate: new Date(),
        online: true
    },
    // {
    //     id: 5,
    //     name: 'Why Sleep',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 6787,
    //     hasParties: false,
    //     hasDeals: true,
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 65,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: false
    // },
    // {
    //     id: 6,
    //     name: 'Kolasi',
    //     city: 'Αθήνα',
    //     stars: 5,
    //     starsCount: 123,
    //     hasParties: true,
    //     hasDeals: true,
    //     attachmentId: LOGO_IMAGE,
    //     minimumReservationPrice: 66,
    //     minimumReservationPersons: 5,
    //     storeType: 1,
    //     isOpen: true
    // }
]

export let NEW_ENTRY_EVENTS: FeaturedEvents[] = [
    {
        id: 1,
        storeType: StoreTypeIdEnum.CLUBS,
        eventName: 'Τα σπαμε ολα την Κυριακη 1',
        eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
        eventImg: LOGO_IMAGE
    },
    {
        id: 2,
        storeType: StoreTypeIdEnum.CLUBS,
        eventName: 'Τα σπαμε ολα την Κυριακη 2',
        eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
        eventImg: LOGO_IMAGE
    },
    {
        id: 3,
        storeType: StoreTypeIdEnum.RAKADIKA,
        eventName: 'Τα σπαμε ολα την Κυριακη 3',
        eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
        eventImg: LOGO_IMAGE
    },
    {
        id: 4,
        storeType: StoreTypeIdEnum.LIVESTAGES,
        eventName: 'Τα σπαμε ολα την Κυριακη 4',
        eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
        eventImg: LOGO_IMAGE
    },
    {
        id: 5,
        storeType: StoreTypeIdEnum.BARS,
        eventName: 'Τα σπαμε ολα την Κυριακη 5',
        eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
        eventImg: LOGO_IMAGE
    },
    {
        id: 6,
        storeType: StoreTypeIdEnum.BARS,
        eventName: 'Τα σπαμε ολα την Κυριακη 6',
        eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event \n\nΠεριγραφή event Περιγραφή event Περιγραφή event',
        eventImg: LOGO_IMAGE
    },
]

export let HOME_PAGE_IMAGES = [
   '../../assets/img/clubs/club-image.jpg',
    '../../assets/img/clubs/mpouzoukia.jpg',
    '../../assets/img/clubs/rakadika.jpg',
    '../../assets/img/bar2.jpg',
]

export let NEW_STORE_IMAGES = [
    '../../assets/img/clubs/club-image.jpg',
    '../../assets/img/clubs/mpouzoukia.jpg',
    '../../assets/img/clubs/rakadika.jpg',
    '../../assets/img/bar2.jpg',
    '../../assets/img/rakadika/ilisia1.jpg',
    '../../assets/img/clubs/nightclub.jpg',
]

export let MUSIC: Music[] = [
    {
        id: 1,
        name: 'Rnb'
    },
    {
        id: 2,
        name: 'Ελληνικά'
    },
    {
        id: 3,
        name: 'Pop'
    },
    {
        id: 4,
        name: 'Rock'
    },
    {
        id: 5,
        name: 'House'
    },
    {
        id: 6,
        name: 'Drum `n` Bass'
    },
    {
        id: 7,
        name: 'Τσιφτετελια'
    },
    {
        id: 8,
        name: 'Έντεχνα'
    },
    {
        id: 9,
        name: 'Λαικά'
    },
    {
        id: 10,
        name: 'Mainstream Ελληνικά'
    },
    {
        id: 11,
        name: 'Alternative'
    },
    {
        id: 12,
        name: 'Rap'
    },
    {
        id: 13,
        name: 'Afro'
    },
    {
        id: 14,
        name: 'Hip Hop'
    },
    {
        id: 15,
        name: 'Trap'
    },
    {
        id: 16,
        name: 'Techno'
    },
    {
        id: 17,
        name: 'Reggae'
    },
    {
        id: 18,
        name: 'Disco'
    },
    {
        id: 19,
        name: 'Funk'
    },
    {
        id: 20,
        name: 'Latin'
    },
    {
        id: 21,
        name: 'Soul'
    },
    {
        id: 22,
        name: 'Jazz'
    },
    {
        id: 23,
        name: 'Electronic'
    },
    {
        id: 24,
        name: 'Blues'
    },
    {
        id: 25,
        name: 'Dance'
    },
    {
        id: 26,
        name: 'Chill'
    }
]

// επιστρεφει τις τελευταιες 25 ενημερωσεις. ΘΑ μου ερχονται ηδη μαζι και με general και με user notitifcations. Αν ο χρηστης τις εχει διαβασει ολες ( αυτο θα γινεται στο backeend),
// θα επιστρεφει αδειο πινακα. Αλλιως αν καποια δεν την εχει διαβασει δεν θα τις εμφανιζει. Θα ερχονται παντα οι 20 πιο προσφατες. Οποτε αν εχει διαβασει απο τις 20 πιο προσφατες τις 10,
// θα μου ερθουν μετα οι 10. Δηλαδη δεν θα συμπληρωθουν με πιο παλιες. Ειναι σαν stack. μπαινουν απο πανω και διατηρουμε παντα τον ιδιο αριθμο .
// ΜΕ το token θα αναγνωριζει αν θα πρεπει να στειλει του χρηστη τις ενημερωσεις που τον αφοορουν ή οχι.
export let NOTIFICATIONS: Notifications[] = [
    {
        id: 1,
        title: 'Καλώς ήρθατε στην εφαρμογή μας',
        content:'Το Reserve σε ευχαριστεί για την εγγραφή σου. Ελπίζουμε να απολάυσεις τα προνόμια που δίνει η εφαρμογή μας. Η εφαρμογή ξεκίνησε όπως όλες οι καλές ιδέες. Μέσα απο συζητήσεις με φίλους και τις παρέες έιδαμε ότι κάτι λείπει από την Ελληνική αγορά. Ελπίζουμε να σε βοηθήσουμε να έχεις πιο ξεκούραστες αλλά και πιο προσιτές κρατήσεις',
        type: NotificationTypeEnum.GENERAL,
        storeId: 0
    },
    {
        id: 2,
        title: 'Ενημέρωση από Mylos Club',
        content: 'Σας ενημερώνουμε ότι προστέθηκε Deal για την ημέρα Πέμπτη. Σειρετε αριστερα για να δείτε το προγραμμα του μαγαζιού',
        type: NotificationTypeEnum.STORE,
        storeId: 1
    },
    {
        id: 3,
        img: '../../../assets/img/drink.jpg',
        title: 'Ενημέρωση από Mylos Club',
        content: 'Σας ενημερώνουμε ότι προστέθηκε Deal για την ημέρα Πέμπτη. Σειρετε αριστερα για να δείτε το προγραμμα του μαγαζιού',
        type: NotificationTypeEnum.STORE,
        storeId: 1
    },
    {
        id: 4,
        img: '../../../assets/img/bar.jpg',
        title: 'Ενημέρωση από Ηλισια Πεδια',
        content: 'Σας ενημερώνουμε ότι προστέθηκε Deal για την ημέρα Πέμπτη. Σειρετε αριστερα για να δείτε το προγραμμα του μαγαζιού',
        type: NotificationTypeEnum.STORE,
        storeId: 3
    },
    {
        id: 5,
        img: '../../../assets/img/balloons.png',
        title: 'Ενημέρωση από Reserve',
        content: 'Σας ενημερώνουμε ότι λόγο ότι είστε εξαιρετικός χρήστης της εφαρμογής μας σας δίνουμε το κουπόνι AS234fd για να το χρησιμοποιείσεται σε όποια κράτηση θέλετε',
        type: NotificationTypeEnum.GENERAL,
        storeId: 0
    }
]

export let ALREADY_RESERVATION: {alreadyReservation: boolean} = {
    alreadyReservation: Math.floor(Math.random() * 5) > 5 ? true : false,
}

export let USER_FAVOURITE_ALREADY: {isFavourite: boolean} = {
    isFavourite: Math.floor(Math.random() * 10) > 8 ? true : false
}

export let EL_LANG = {
    "HOME": {
        "title": "Αλλαγή σε Αγγλικά"
    },
    "MENU" :{
      "SIDE_DISHES": "Ορεκτικά",
      "SAUCE": "Sauce",
      "MAIN_DISH": "Κυρίως Πιάτα",
      "SALAD": "Σαλάτες",
      "DRINKS": "Ποτά",
      "VARIETIES": "Ποικιλίες"
    }
}

export let EN_LANG = {
    "HOME": {
        "title": "Change to Greek"
    },
    "MENU": {
      "SIDE_DISHES": "Side dished",
      "SAUCE": "Sauce",
      "MAIN_DISH": "Main dishes",
      "SALAD": "Salads",
      "DRINKS": "Drinks",
      "VARIETIES": "Variets of food"
    }
}

export let FAQ: Faq[] = [
    {
        question: 'Πως κάνω κράτηση στο Reserve;',
        answer: 'Μπορείς να κάνεις κράτηση με 2 τρόπους. \n Είτε με την κανονική κράτηση είτε με την κράτηση μέσω κάποιο Deal'
    },
    {
        question: 'Τα λεφτά που προπληρώνω αφαιρούνται απο το λογαριασμό;',
        answer: 'Σωστά, με την προκαταβολή που δίνεις τα λεφτά αυτά αφαιρούνται από τον τελικό λογαριασμό. \n Το μαγαζί νιώθει ασφάλεια ότι πραγματικά θα έρθει στην κράτηση και εσύ εξασφαλίζεις TOKENS για να κερδίσεις προσφορές στις επόμενες αγορές σου.'
    },
    {
        question: 'Μπορώ να επεξεργαστώ την κράτηση μου όσες φορές θέλω;',
        answer: 'Δεν υπάρχει κανένα όριο στο πόσρες φορές θα μπορείς να πεξεργαστείς μία κράτηση αρκεί να υπάρχει διαθέσιμος χώρος αν θα βάλεις παραπάνω άτομα'
    },

];

export let RECENT_SEARCH: RecentSearch[] = [
    {
        id: 1,
        searchtext: 'text1'
    },
    {
        id: 2,
        searchtext: 'text2'
    },
    {
        id: 3,
        searchtext: 'text3'
    },
    {
        id: 4,
        searchtext: 'text4'
    },
    {
        id: 5,
        searchtext: 'text5'
    }
];

export let RAKADIKO_GROUP_ITEMS: Group[] = [
  {
    label: "MENU.SIDE_DISHES",
    value: MenuEnum.SIDE_DISHES,
    items: [
      {
        label: 'Τυροκροκέτες',
        value: 'SIDE_DISHES1',
      },
      {
        label: 'Φέτα με μέλι',
        value: 'SIDE_DISHES2',
      },
      {
        label: 'Κολοκυθοκεφτέδες',
        value: 'SIDE_DISHES3',
      },
    ]
  },
  {
    label: "MENU.MAIN_DISH",
    value: MenuEnum.MAIN_DISH,
    items: [
      {
        label: 'Μπριζολάκια',
        value: 'MAIN_DISH1'
      },
      {
        label: 'Φτερούγες κοτόπουλο με BBQ sauce',
        value: 'MAIN_DISH2'
      },
      {
        label: 'Μικρή ποικιλία',
        value: 'MAIN_DISH3'
      },
      {
        label: 'Μεγάλη ποικιλία',
        value: 'MAIN_DISH4'
      }
    ]
  },
  {
    label: "MENU.DRINKS",
    value: MenuEnum.DRINKS,
    items: [
      {
        label: 'Ημίγλυκο Κόκκινο Κρασί',
        value: 'DRINKS1'
      },
      {
        label: 'Ξηρό Κόκκινο Κρασί',
        value: 'DRINKS2'
      },
      {
        label: 'Ξηρό Ροζέ Κρασί 500ml',
        value: 'DRINKS3'
      },
      {
        label: 'Ξηρό Λευκό Κρασί',
        value: 'DRINKS4'
      },
      {
        label: 'Ρακί Χύμα',
        value: 'DRINKS5'
      },
    ]
  },
];

export let ADMIN_SCHEDULE: ScheduleAdmin[] = [
  {
    weekly: [
      {
        day: 1,
        workingHoursFrom: 'Wed Jun 29 2022 22:09:33 GMT+0300 (Eastern European Summer Time)',
        workingHoursTo: 'Wed Jun 29 2022 19:44:33 GMT+0300 (Eastern European Summer Time)',
        dayTimes: [
          {
              hours: '22',
              minutes: '00'
          },
          {
              hours: '22',
              minutes: '30'
          },
          {
              hours: '23',
              minutes: '00'
          },
          {
              hours: '23',
              minutes: '30'
          },
          {
              hours: '0', //Ειναι 12 το βραδυ
              minutes: '30'
          },
          {
              hours: '0', //Ειναι 12 το βραδυ
              minutes: '00'
          },
        ],
        availableNumberOfPeople: 300,
        others: {
            musics: [1,3,4] ,
            people: 6,
            price: 80,
        },
        rakadika: null
      },
      {
        workingHoursFrom: 'Wed Jun 29 2022 23:09:33 GMT+0300 (Eastern European Summer Time)',
        workingHoursTo: 'Wed Jun 29 2022 06:23:33 GMT+0300 (Eastern European Summer Time)',
        day: 5,
        dayTimes: [
            {
                hours: '22',
                minutes: '00'
            },
            {
                hours: '22',
                minutes: '30'
            },
            {
                hours: '23',
                minutes: '00'
            },
            {
                hours: '23',
                minutes: '30'
            },
            {
                hours: '0', //Ειναι 12 το βραδυ
                minutes: '30'
            },
            {
                hours: '0', //Ειναι 12 το βραδυ
                minutes: '00'
            },
        ],
        availableNumberOfPeople: 300,
        others: {
          musics: [1,6,7] ,
          people: 4,
          price: 90,
        },
        rakadika: null
      },
    ],
    eventDeals: [
      {
        day: 1,
        deals: [
          {
            maxPeople: 5,
            price: 160,
            description: 'Arxiko 1.1 Στα 2 μπουκάλια σας κερνάμε 1 γύρα από ένα απλό ποτό της επιλογής σας',
            others: {
              beverageType: 1,
              beverageNum: 3,
              treatType: 1,
              treatNumber: 2
            },
            rakadika: null
          },
          {
            maxPeople: 10,
            price: 200,
            description: 'Arxiko 1.2 Στα 2 μπουκάλια σας κερνάμε 1 γύρα από ένα απλό ποτό της επιλογής σας',
            others: {
              beverageType: 7,
              beverageNum: 2,
              treatType: 2,
              treatNumber: 2
            },
            rakadika: null
          }
        ],
        event: {
          eventName: 'Τα σπαμε ολα 1',
          eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event 1\n\nΠεριγραφή event Περιγραφή event Περιγραφή event 1',
          eventImg: {
            objectURL: EVENT_PHOTO,
            lastModified: 1656252452073,
            lastModifiedDate: new Date(),
            name: "Main_logo.jpg",
            size: 901840,
            type: "image/jpeg",
            webkitRelativePath: ""
          }
      }
      },
      {
        day: 5,
        deals: [],
        event: {
          eventName: 'Τα σπαμε ολα 5',
          eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event 5\n\nΠεριγραφή event Περιγραφή event Περιγραφή event 5',
          eventImg: {
            objectURL: EVENT_PHOTO,
            lastModified: 1656252452073,
            lastModifiedDate: new Date(),
            name: "Main_logo.jpg",
            size: 901840,
            type: "image/jpeg",
            webkitRelativePath: ""
          }
        }
      }
    ],
    specialDays: [
      {
        dayDate: new Date('05/09/2022'),
        workingHoursFrom: 'Wed Jun 29 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
        workingHoursTo: 'Wed Jun 29 2022 05:12:33 GMT+0300 (Eastern European Summer Time)',
        availableNumberOfPeople: 160,
        dayTimes: [
          {
            hours: '22',
            minutes: '00',
        },
        {
            hours: '22',
            minutes: '30',
        },
        {
            hours: '23',
            minutes: '00',
        },
        ],
        others: {
          musics: [4,6,15] ,
          people: 6,
          price: 120,
        },
        rakadika: null,
        isOpen: true
      },
      {
        dayDate: new Date('Wed Jul 29 2022 21:09:33 GMT+0300 (Eastern European Summer Time)'),
        workingHoursFrom: 'Wed Jun 29 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
        workingHoursTo: 'Wed Jun 29 2022 05:12:33 GMT+0300 (Eastern European Summer Time)',
        availableNumberOfPeople: 160,
        dayTimes: [
          {
            hours: '22',
            minutes: '00',
        },
        {
            hours: '22',
            minutes: '30',
        },
        {
            hours: '23',
            minutes: '00',
        },
        ],
        others: {
          musics: [4,6,15] ,
          people: 6,
          price: 120,
        },
        rakadika: null,
        isOpen: false
      },
    ],
    specialEventsDeals: []
  },
  {
    weekly: [
      {
        workingHoursFrom: '21:00',
        workingHoursTo: '06:00',
        day: 1,
        dayTimes: [
          {
              hours: '22',
              minutes: '00'
          },
          {
              hours: '22',
              minutes: '30'
          },
          {
              hours: '23',
              minutes: '00'
          },
          {
              hours: '23',
              minutes: '30'
          },
          {
              hours: '0', //Ειναι 12 το βραδυ
              minutes: '30'
          },
          {
              hours: '0', //Ειναι 12 το βραδυ
              minutes: '00'
          },
        ],
        availableNumberOfPeople: 300,
        others: {
          musics: [1,2,3] ,
          people: 6,
          price: 85,
        },
        rakadika: null
      },
    ],
    eventDeals: [],
    specialDays: [],
    specialEventsDeals: []
  },
  {
    weekly: [
      {
        workingHoursFrom: 'Wed Jun 29 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
        workingHoursTo: 'Wed Jun 29 2022 05:12:33 GMT+0300 (Eastern European Summer Time)',
        day: 1,
        dayTimes: [
            {
                hours: '22',
                minutes: '00',
                discount: '0'
            },
            {
                hours: '22',
                minutes: '30',
                discount: '15'
            },
            {
                hours: '23',
                minutes: '00',
                discount: '15'
            },
            {
                hours: '23',
                minutes: '30',
                discount: '0'
            },
            {
                hours: '0', //Ειναι 12 το βραδυ
                minutes: '30',
                discount: '20'
            },
            {
                hours: '0', //Ειναι 12 το βραδυ
                minutes: '00',
                discount: '0'
            },
        ],
        availableNumberOfPeople: 100,
        others: null,
        rakadika: {
          people: 1,
          price: 10,
        }
      },
      {
        workingHoursFrom: 'Wed Jun 29 2022 18:09:33 GMT+0300 (Eastern European Summer Time)',
        workingHoursTo: 'Wed Jun 29 2022 03:09:33 GMT+0300 (Eastern European Summer Time)',
        day: 4,
        dayTimes: [
            {
                hours: '13',
                minutes: '00',
                discount: '15'
            },
            {
                hours: '14',
                minutes: '30',
                discount: '5'
            },
            {
                hours: '15',
                minutes: '00',
                discount: '4'
            },
            {
                hours: '16',
                minutes: '30',
                discount: '22'
            },
            {
                hours: '0', //Ειναι 12 το βραδυ
                minutes: '30',
                discount: '12'
            },
            {
                hours: '0', //Ειναι 12 το βραδυ
                minutes: '00',
                discount: '0'
            },
        ],
        availableNumberOfPeople: 111,
        others: null,
        rakadika: {
          people: 1,
          price: 12,
        }
      }
    ],
    eventDeals: [
      {
        day: 4,
        deals: [],
        event: {
          eventName: 'Τα σπαμε ολα 2',
          eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event 2\n\nΠεριγραφή event Περιγραφή event Περιγραφή event 2',
          eventImg: {
            objectURL: EVENT_PHOTO,
            lastModified: 1656252452073,
            lastModifiedDate: new Date(),
            name: "Main_logo.jpg",
            size: 901840,
            type: "image/jpeg",
            webkitRelativePath: ""
          },
        },
      },
      {
        day: 6,
        deals: [
          {
            maxPeople: 10,
            price: 12,
            description: 'Arxiko description 2.1',
            others: null,
            rakadika: {
              menuItems: [
                {
                  label: "SIDE_DISHES1",
                  value: 2
                },
                {
                  label: "SIDE_DISHES2",
                  value: 3
                },
                {
                  label: "DRINKS4",
                  value: 1
                },
                {
                  label: "DRINKS5",
                  value: 1
                }
              ],
            }
          },
          {
            maxPeople: 15,
            price: 10,
            description: 'Arxiko description 2.2',
            others: null,
            rakadika: {
              menuItems: [
                {
                label: "SIDE_DISHES1",
                value: 2
                },
                {
                  label: "DRINKS5",
                  value: 3
                }
              ],
            }
          }
        ],
        event: {
          eventName: 'Τα σπαμε ολα 6',
          eventText: 'Περιγραφή event Περιγραφή event Περιγραφή event 6\n\nΠεριγραφή event Περιγραφή event Περιγραφή event 6',
          eventImg: {
            objectURL: EVENT_PHOTO,
            lastModified: 1656252452073,
            lastModifiedDate: new Date(),
            name: "Main_logo.jpg",
            size: 901840,
            type: "image/jpeg",
            webkitRelativePath: ""
          },

        },
      }
    ],
    specialDays: [
      {
        dayDate: new Date(),
        workingHoursFrom: 'Wed Aug 29 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
        workingHoursTo: 'Wed Jul 22 2022 05:12:33 GMT+0300 (Eastern European Summer Time)',
        availableNumberOfPeople: 150,
        dayTimes: [
          {
            hours: '22',
            minutes: '00',
            discount: '0'
        },
        {
            hours: '22',
            minutes: '30',
            discount: '15'
        },
        {
            hours: '23',
            minutes: '00',
            discount: '15'
        },
        ],
        others: null,
        rakadika: {
          people: 1,
          price: 12,
        },
        isOpen: true
      },
      {
        dayDate: new Date('Wed Jul 15 2022 21:49:33 GMT+0300 (Eastern European Summer Time)'),
        dayTimes: [
          {
            hours: '23',
            minutes: '30',
            discount: '0'
          },
          {
              hours: '0', //Ειναι 12 το βραδυ
              minutes: '30',
              discount: '20'
          },
          {
              hours: '0', //Ειναι 12 το βραδυ
              minutes: '00',
              discount: '0'
          },
        ],
        workingHoursFrom: 'Wed Jun 29 2022 21:49:33 GMT+0300 (Eastern European Summer Time)',
        workingHoursTo: 'Wed Jul 12 2022 00:09:33 GMT+0300 (Eastern European Summer Time)',
        availableNumberOfPeople: 125,
        others: null,
        rakadika: {
          people: 1,
          price: 0,
        },
        isOpen: true
      },
      {
        dayDate: new Date('Wed Jul 25 2022 21:49:33 GMT+0300 (Eastern European Summer Time)'),
        dayTimes: [
          {
            hours: '23',
            minutes: '30',
            discount: '0'
          },
          {
              hours: '0', //Ειναι 12 το βραδυ
              minutes: '30',
              discount: '20'
          },
          {
              hours: '0', //Ειναι 12 το βραδυ
              minutes: '00',
              discount: '0'
          },
        ],
        workingHoursFrom: 'Wed Jun 29 2022 21:49:33 GMT+0300 (Eastern European Summer Time)',
        workingHoursTo: 'Wed Jul 12 2022 00:09:33 GMT+0300 (Eastern European Summer Time)',
        availableNumberOfPeople: 125,
        others: null,
        rakadika: {
          people: 1,
          price: 0,
        },
        isOpen: true
      }
    ],
    specialEventsDeals: []
  }
];

export let DISABLED_DATES: string[] = [
  'Wed Jun 18 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
  'Wed Jun 19 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
  'Wed Jun 20 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
  'Wed Jun 25 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
  'Wed Jun 26 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
  'Wed Jun 27 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
  'Wed Jun 11 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
  'Wed Jun 12 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
  'Wed Jun 13 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
  'Wed Jun 14 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
  'Wed Jun 21 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
  'Wed Jun 28 2022 21:09:33 GMT+0300 (Eastern European Summer Time)',
];

export let VALID_MANUAL_RESERVATIONS: ManualReservations[] = [
  {
    id: 1,
    reservationNumber: '18304kdjh84',
    fullname: 'Νωντας Αντεμπαγιο',
    people: 6,
    comment: 'Προτιμηση σε καναπε',
    phone: '6879058690',
    storeId: 1,
    wishDate: new Date('Wed Aug 29 2022 22:09:33 GMT+0300 (Eastern European Summer Time)'),
    cancelled: false,
    noShow: false
  },
  {
    id: 2,
    reservationNumber: '18304kdjh84',
    fullname: 'Νωντας Αντεμπαγιο',
    people: 6,
    comment: 'Προτιμηση σε καναπε',
    phone: '6879058690',
    storeId: 1,
    wishDate: new Date('Wed Aug 29 2022 22:09:33 GMT+0300 (Eastern European Summer Time)'),
    cancelled: false,
    noShow: false
  },
  {
    id: 3,
    reservationNumber: '18304kdjh84',
    fullname: 'Νωντας Αντεμπαγιο',
    people: 6,
    comment: 'Προτιμηση σε καναπε',
    phone: '6879058690',
    storeId: 3,
    wishDate: new Date('Wed Aug 29 2022 22:09:33 GMT+0300 (Eastern European Summer Time)'),
    cancelled: false,
    noShow: false
  },
];

export let CANCEL_MANUAL_RESERVATIONS: ManualReservations[] = [
  {
    id: 1,
    reservationNumber: '18ol039djh84',
    fullname: 'Κωστας Παραδοξος',
    people: 10,
    comment: 'ισως να ακυρωθει',
    phone: '6879023758',
    storeId: 1,
    wishDate: new Date('Wed Aug 29 2022 22:09:33 GMT+0300 (Eastern European Summer Time)'),
    cancelled: true,
    noShow: false
  },
  {
    id: 2,
    reservationNumber: '18ol039djh84',
    fullname: 'Κωστας Παραδοξος',
    people: 10,
    comment: 'ισως να ακυρωθει',
    phone: '6879023758',
    storeId: 3,
    wishDate: new Date('Wed Aug 30 2022 22:09:33 GMT+0300 (Eastern European Summer Time)'),
    cancelled: true,
    noShow: true
  },
  {
    id: 3,
    reservationNumber: '18ol039djh84',
    fullname: 'Κωστας Παραδοξος',
    people: 10,
    comment: 'ισως να ακυρωθει',
    phone: '6879023758',
    storeId: 3,
    wishDate: new Date('Wed Aug 30 2022 22:09:33 GMT+0300 (Eastern European Summer Time)'),
    cancelled: true,
    noShow: true
  },
  {
    id: 4,
    reservationNumber: '18ol039d37ko',
    fullname: 'Κωστας Παραδοξος 2',
    people: 10,
    comment: 'ισως να ακυρωθει 2',
    phone: '6879023758',
    storeId: 3,
    wishDate: new Date('Wed Aug 29 2022 22:09:33 GMT+0300 (Eastern European Summer Time)'),
    cancelled: true,
    noShow: false
  },
];

export let RAKADIKA_DAYTIMES: DayTimes[] = [
  {
      hours: '22',
      minutes: '00',
      discount: '0',
      enable: true
  },
  {
      hours: '22',
      minutes: '30',
      discount: '15',
      enable: true
  },
  {
      hours: '23',
      minutes: '00',
      discount: '15',
      enable: true
  },
  {
      hours: '23',
      minutes: '30',
      discount: '0',
      enable: true
  },
  {
      hours: '0', //Ειναι 12 το βραδυ
      minutes: '30',
      discount: '20',
      enable: true
  },
  {
      hours: '0', //Ειναι 12 το βραδυ
      minutes: '00',
      discount: '0',
      enable: false
  },
]
