"use client";

import { useEffect, useState } from "react";
import { Card } from "../../UI/Layout/Card";

const INITIAL_PHOTOS_TO_RENDER = 24;
const PHOTOS_PAGE_SIZE = 24;
const MIN_GRID_COLUMNS = 2;
const MAX_GRID_COLUMNS = 5;
const PROJECT_GRID_DEFAULTS = { base: 2, md: 3, lg: 2 } as const;
const PHOTO_GRID_DEFAULTS = { base: 2, md: 4, lg: 3 } as const;
type GridMode = "projects" | "photos";

function getDefaultGridColumns(mode: GridMode, screenWidth: number): number {
  if (screenWidth >= 1024) {
    return mode === "projects" ? PROJECT_GRID_DEFAULTS.lg : PHOTO_GRID_DEFAULTS.lg;
  }

  if (screenWidth >= 768) {
    return mode === "projects" ? PROJECT_GRID_DEFAULTS.md : PHOTO_GRID_DEFAULTS.md;
  }

  return mode === "projects" ? PROJECT_GRID_DEFAULTS.base : PHOTO_GRID_DEFAULTS.base;
}

function getGridStyle(columns: number) {
  return {
    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
  };
}

interface Project {
  id: number;
  title: string;
  categories: string[];
  year: string;
  imageUrl: string;
  galleryImages?: string[];
  text?: string;
}

export interface MainGalleryProps {
  viewMode: "projects" | "photos";
  setViewMode: React.Dispatch<React.SetStateAction<"projects" | "photos">>;
  filteredProjects: Project[];
  filteredPhotos: string[];
  onCardClick: (mode: "photos" | "projects", index: number, project?: Project) => void;
}

export function MainGallery({
  viewMode,
  setViewMode,
  filteredProjects,
  filteredPhotos,
  onCardClick,
}: MainGalleryProps) {
  const photosResetKey = `${viewMode}|${filteredPhotos.length}`;
  const [screenWidth, setScreenWidth] = useState<number>(0);
  const [gridColumnOffsets, setGridColumnOffsets] = useState<Record<GridMode, number>>({
    projects: 0,
    photos: 0,
  });

  useEffect(() => {
    const updateScreenWidth = () => setScreenWidth(window.innerWidth);

    updateScreenWidth();
    window.addEventListener("resize", updateScreenWidth);

    return () => window.removeEventListener("resize", updateScreenWidth);
  }, []);

  const adjustGridColumns = (mode: GridMode, delta: number) => {
    setGridColumnOffsets((current) => ({
      ...current,
      [mode]: current[mode] + delta,
    }));
  };

  const currentProjectColumns = Math.min(
    MAX_GRID_COLUMNS,
    Math.max(
      MIN_GRID_COLUMNS,
      getDefaultGridColumns("projects", screenWidth) + gridColumnOffsets.projects
    )
  );
  const currentPhotoColumns = Math.min(
    MAX_GRID_COLUMNS,
    Math.max(
      MIN_GRID_COLUMNS,
      getDefaultGridColumns("photos", screenWidth) + gridColumnOffsets.photos
    )
  );
  const activeColumns = viewMode === "projects" ? currentProjectColumns : currentPhotoColumns;
  const atMinColumns = activeColumns <= MIN_GRID_COLUMNS;
  const atMaxColumns = activeColumns >= MAX_GRID_COLUMNS;

  return (
    <>
      <div className="pb-2 px-1.5 pt-2 flex flex-wrap w-full items-center justify-between gap-2">
        <div className="text-xs">
          <div className="flex">
            <button
              onClick={() => setViewMode("projects")}
              className={`mr-2 cursor-crosshair transition-opacity ${viewMode === "projects" ? "text-foreground" : "text-foreground/50"}`}
            >
              projects {filteredProjects.length}
            </button>
            <button
              onClick={() => setViewMode("photos")}
              className={`mr-2 cursor-crosshair transition-opacity ${viewMode === "photos" ? "text-foreground" : "text-foreground/50"}`}
            >
              photos {filteredPhotos.length}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 px-1 text-lg text-foreground/80">
          <button
            type="button"
            aria-label="Decrease grid columns"
            onClick={() => adjustGridColumns(viewMode, -1)}
            disabled={atMinColumns}
            className="flex h-5 w-5 items-center justify-center bg-background/60 hover:border-foreground/40 disabled:cursor-not-allowed disabled:opacity-30"
          >
            −
          </button>
          <button
            type="button"
            aria-label="Increase grid columns"
            onClick={() => adjustGridColumns(viewMode, 1)}
            disabled={atMaxColumns}
            className="flex h-5 w-5 items-center justify-center bg-background/60 hover:border-foreground/40 disabled:cursor-not-allowed disabled:opacity-30"
          >
            +
          </button>
        </div>
      </div>
      {viewMode === "projects" ? (
        <div className="grid gap-1 px-0" style={getGridStyle(currentProjectColumns)}>
          {filteredProjects.map((project, idx) => (
            <div key={project.id} className="relative group">
              <Card
                imageUrl={project.imageUrl}
                title={project.title}
                imageSizes="(min-width: 1024px) 34vw, (min-width: 768px) 33vw, 50vw"
                priority={idx < 2}
                handleOnClick={() => onCardClick("projects", idx, project)}
              />
            </div>
          ))}
        </div>
      ) : (
        <>
          <PhotosGrid
            key={photosResetKey}
            filteredPhotos={filteredPhotos}
            gridColumns={currentPhotoColumns}
            onCardClick={onCardClick}
          />
        </>
      )}
    </>
  );
}

function PhotosGrid({
  filteredPhotos,
  gridColumns,
  onCardClick,
}: {
  filteredPhotos: string[];
  gridColumns: number;
  onCardClick: (mode: "photos" | "projects", index: number) => void;
}) {
  const [visiblePhotosCount, setVisiblePhotosCount] = useState(
    INITIAL_PHOTOS_TO_RENDER
  );

  const photosToRender = filteredPhotos.slice(0, visiblePhotosCount);

  return (
    <>
      <div className="grid gap-0.5" style={getGridStyle(gridColumns)}>
        {photosToRender.map((photo, index) => (
          <Card
            key={photo + index}
            imageUrl={photo}
            title=""
            imageSizes="(min-width: 1024px) 23vw, (min-width: 768px) 25vw, 50vw"
            priority={index < 6}
            handleOnClick={() => onCardClick("photos", index)}
          />
        ))}
      </div>

      {filteredPhotos.length > visiblePhotosCount && (
        <div className="flex justify-center py-10">
          <button
            className="cursor-crosshair text-xs transition-opacity text-foreground/80 hover:text-foreground"
            onClick={() =>
              setVisiblePhotosCount((n) =>
                Math.min(filteredPhotos.length, n + PHOTOS_PAGE_SIZE)
              )
            }
          >
            load more [{Math.min(
              filteredPhotos.length,
              visiblePhotosCount + PHOTOS_PAGE_SIZE
            )}
            /{filteredPhotos.length}]
          </button>
        </div>
      )}
    </>
  );
}
