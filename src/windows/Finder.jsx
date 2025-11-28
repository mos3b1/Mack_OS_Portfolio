import WindowControls from "#components/windowControls";
import { Search } from "lucide-react";
import React from "react";
import windowWrapper from "#hoc/windowWrapper";
import useLocationStore from "#store/lacation";
import { locations } from "#constants/page";
import clsx from "clsx";
import useWindowStore from "#store/window";

const Finder = () => {
  const { openWindow } = useWindowStore();
  const { setActiveLocation, activelocation } = useLocationStore();

  const openitem = (item) => {
    console.log("Opening item:", item); // Debug log

    if (item.fileType === "pdf") return openWindow("resume");
    if (item.kind === "folder") return setActiveLocation(item);
    if (["fig", "url"].includes(item.fileType) && item.href)
      return window.open(item.href, "_blank");

    // Handle text files - ensure we're passing the correct data
    if (item.fileType === "txt") {
      console.log("Opening text file with data:", item); // Debug log
      return openWindow("txtfile", {
        name: item.name,
        description: item.description,
        subtitle: item.subtitle,
        image: item.imageUrl || item.image, // Use imageUrl if available, fallback to image
      });
    }

    if (item.fileType === "img") {
      console.log("Opening image file with data:", item);
      return openWindow("imgfile", {
        name: item.name,
        imageUrl: item.imageUrl,
        description: item.description,
      });
    }

    // Generic fallback for other file types
    openWindow(`${item.fileType}${item.kind}`, item);
  };

  const renderList = (name, items) => (
    <div>
      <h3>{name}</h3>
      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            onClick={() => setActiveLocation(item)}
            className={clsx(
              item.id === activelocation.id ? "active" : "not-active"
            )}
          >
            <img src={item.icon} className="w-4" alt={item.name} />
            <p className="text-sm font-medium truncate">{item.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <div id="window-header">
        <WindowControls target="finder" />
        <Search />
      </div>

      <div className="bg-white flex h-full">
        <div className="sidebar">
          {renderList("Favorites", Object.values(locations))}
          {renderList("Work", locations.work.children)}
        </div>

        <ul className="content">
          {activelocation?.children.map((item) => (
            <li
              key={item.id}
              className={item.position}
              onClick={() => openitem(item)}
            >
              <img src={item.icon} alt={item.name} />
              <p>{item.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const FinderWindow = windowWrapper(Finder, "finder");
export default FinderWindow;
