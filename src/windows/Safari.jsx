import WindowControls from "#components/windowControls";
import { blogPosts } from "#constants/page";
import windowWrapper from "#hoc/windowWrapper";
import {
  ChevronLeft,
  ChevronRight,
  PanelLeft,
  Plus,
  Search,
  Share,
  ShieldHalf,
  Copy,
  MoveRight,
} from "lucide-react";

const Safari = () => {
  return (
    <>
      <div id="window-header">
        <WindowControls target="safari" />
        <h2>Articles</h2>
      </div>

      {/* Browser Controls */}
      <div className="browser-controls flex items-center gap-4 px-4 py-3 bg-gray-50 border-b">
        <PanelLeft className="icon" />
        <div className="nav-controls flex items-center gap-1">
          <ChevronLeft className="icon" />
          <ChevronRight className="icon" />
        </div>
        
        <div className="search">
          <ShieldHalf className="icon" />
          <Search className="icon" />
          <input
            type="text"
            placeholder="Search or enter website name"
            className="flex-1 outline-none"
          />
        </div>

        <div className="browser-actions flex items-center gap-5">
          <Share className="icon" />
          <Plus className="icon" />
          <Copy className="icon" />
        </div>
      </div>

      {/* Blog Content */}
      <div className="blog">
        <h2>My Developer Blog</h2>
        
        <div className="space-y-8">
          {blogPosts.map(({ id, image, title, date, link }) => (
            <div key={id} className="blog-post">
              <div className="col-span-2">
                <img src={image} alt={title} />
              </div>

              <div className="content">
                <p>{date}</p>
                <h3>{title}</h3>
                <a 
                  href={link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Check out the full post <MoveRight className="icon-hover" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const SafariWindow = windowWrapper(Safari, "safari");
export default SafariWindow;