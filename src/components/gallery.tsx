"use client";

import { useEffect, useRef, useState } from "react";
import { assetPath, data, type GalleryItem } from "@/lib/data";
import { Icon } from "./icons";
import { Eyebrow, SampleImage } from "./ui";

export function Gallery({
  department,
  title,
  description,
}: {
  department?: string;
  title?: string;
  description?: string;
}) {
  const [filter, setFilter] = useState("All media");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [videoError, setVideoError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const media = data.gallery.filter((item) => !department || item.department === department);
  const items = media.filter(
    (item) =>
      filter === "All media" ||
      (filter === "Photos" && item.type === "photo") ||
      (filter === "Videos" && item.type === "video") ||
      filter === item.category,
  );
  useEffect(() => {
    if (!selected) return;
    previousFocus.current = document.activeElement as HTMLElement;
    dialog.current?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus();
    };
  }, [selected]);
  const close = () => {
    dialog.current?.close();
    setSelected(null);
    setVideoError(false);
  };
  return (
    <section className="section">
      {title && (
        <div className="section-heading">
          <div>
            <Eyebrow>A LOOK AROUND</Eyebrow>
            <h2>{title}</h2>
          </div>
          {description && <p>{description}</p>}
        </div>
      )}
      <div className="gallery-toolbar">
        <div className="filter-tabs" aria-label="Filter gallery">
          {[
            "All media",
            ...(media.some((item) => item.type === "photo") ? ["Photos"] : []),
            ...(media.some((item) => item.type === "video") ? ["Videos"] : []),
            ...(!department ? new Set(media.map((item) => item.category)) : []),
          ].map((item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="media-count" role="status">
          {items.length} {items.length === 1 ? "moment" : "moments"}
        </span>
      </div>
      <div className="gallery-grid">
        {items.map((item, index) => (
          <button
            className={`gallery-card gallery-tone-${index % 3}`}
            key={item.id}
            onClick={() => {
              setVideoError(false);
              setSelected(item);
            }}
            aria-label={`View ${item.title}${item.type === "video" ? " video" : " image"}`}
          >
            <div className="gallery-card-media">
              <SampleImage alt={item.title} src={item.thumbnail} sample={item.sample} />
              {item.type === "video" ? (
                <span className="play-button">
                  <Icon name="play" size={25} />
                </span>
              ) : (
                <span className="gallery-expand">
                  <Icon name="diagonal" size={20} />
                </span>
              )}
              <span className="media-type">{item.type === "video" ? "VIDEO" : "PHOTO"}</span>
            </div>
            <div className="gallery-card-body">
              <span className="small-label">{item.category}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </button>
        ))}
      </div>
      {media.some((item) => item.sample) && (
        <p className="quiet-note">
          Sample images and video shown for preview. Hospital media will be added here.
        </p>
      )}
      {selected && (
        <dialog
          ref={dialog}
          className="media-dialog"
          aria-labelledby="media-title"
          onCancel={(event) => {
            event.preventDefault();
            close();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="dialog-header">
            <div>
              <span className="small-label">
                {selected.sample ? "SAMPLE " : ""}
                {selected.type.toUpperCase()}
              </span>
              <h2 id="media-title">{selected.title}</h2>
            </div>
            <button className="close-button" onClick={close} aria-label="Close media preview">
              <Icon name="close" size={23} />
            </button>
          </div>
          {selected.type === "video" ? (
            <>
              <video
                key={selected.id}
                controls
                playsInline
                preload="metadata"
                poster={assetPath(selected.thumbnail)}
                onError={() => setVideoError(true)}
              >
                <source src={assetPath(selected.url)} type="video/mp4" />
                <track
                  kind="captions"
                  src={assetPath("/sample-video.vtt")}
                  srcLang="en"
                  label="English"
                  default
                />
                Your browser does not support video playback.
              </video>
              {videoError && (
                <p className="video-error" role="alert">
                  The sample video could not be loaded. The external sample URL may have expired.{" "}
                  <a href={assetPath(selected.url)} target="_blank" rel="noopener noreferrer">
                    Try opening the source video
                  </a>
                  .
                </p>
              )}
            </>
          ) : (
            <img
              className="dialog-image"
              src={assetPath(selected.url)}
              alt={
                selected.sample ? `${selected.title} — sample image placeholder` : selected.title
              }
            />
          )}
          <p className="dialog-caption">
            {selected.description}
            {selected.sample ? " · Preview media" : ""}
          </p>
        </dialog>
      )}
    </section>
  );
}
