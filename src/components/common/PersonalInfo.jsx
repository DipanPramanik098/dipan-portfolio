import {
  UserRound,
  MapPin,
  GraduationCap,
  Languages,
  Mail,
  BriefcaseBusiness,
} from "lucide-react";

import { personal } from "../../data/personal";

import { getEducationTimeline } from "../../data/education";

function PersonalInfo() {
  const latestEducation = getEducationTimeline()[0];

  const information = [
    {
      id: "name",
      label: "Name",
      value: `${personal.firstName} ${personal.lastName}`,
      icon: UserRound,
    },

    {
      id: "location",
      label: "Location",
      value: `${personal.location.city}, ${personal.location.country}`,
      icon: MapPin,
    },

    {
      id: "education",
      label: "Education",
      value: latestEducation
        ? [latestEducation.degree, latestEducation.specialization]
            .filter(Boolean)
            .join(" — ")
        : "",
      icon: GraduationCap,
    },

    {
      id: "languages",
      label: "Languages",
      value: personal.languages?.join(", "),
      icon: Languages,
    },

    {
      id: "email",
      label: "Email",
      value: personal.email,
      icon: Mail,
      href: personal.email ? `mailto:${personal.email}` : undefined,
    },

    {
      id: "availability",
      label: "Availability",
      value: personal.availableForWork
        ? "Open to Opportunities"
        : "Currently Unavailable",
      icon: BriefcaseBusiness,
    },
  ];

  const visibleInformation = information.filter((item) => item.value?.trim());

  return (
    <dl
      className="
        grid
        grid-cols-1
        gap-6
        rounded-3xl
        border
        border-default
        bg-card
        p-6
        sm:grid-cols-2
        md:p-8
        lg:grid-cols-3
        lg:gap-8
      "
    >
      {visibleInformation.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className="
              group
              flex
              min-w-0
              items-start
              gap-4
            "
          >
            {/* Icon Container */}
            <div
              className="
                flex
                size-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-primary/10
                text-primary
                transition-colors
                duration-300
                group-hover:bg-primary/20
              "
            >
              <Icon size={21} aria-hidden="true" />
            </div>

            {/* Information */}

            <div className="min-w-0">
              <dt className="mb-1 text-sm text-muted">{item.label}</dt>

              <dd className="wrap-anywhere text-sm font-medium text-heading sm:text-base">
                {item.href ? (
                  <a
                    href={item.href}
                    className="
                      transition-colors
                      duration-300
                      hover:text-primary
                    "
                  >
                    {item.value}
                  </a>
                ) : (
                  <span>{item.value}</span>
                )}
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}

export default PersonalInfo;
