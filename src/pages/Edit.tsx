import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { Movie } from "../types/Movies";

function EditPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [title, setTitle] = useState<string>("");
  const [poster, setPoster] = useState<string>("");
  const [duration, setDuration] = useState<number>(0);
  const [category, setCategory] = useState<string>("");

  
  useEffect(() => {
    if (!id) return;

    (async () => {
      try {
        const { data } = await axios.get<Movie>(
          `http://localhost:3000/movies/${id}`
        );
        setTitle(data.title);
        setPoster(data.poster);
        setDuration(data.duration);
        setCategory(data.category);
      } catch (error) {
        toast.error("Không lấy được dữ liệu");
      }
    })();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const updateMovie: Omit<Movie, "id"> = {
      title,
      poster,
      duration,
      category,
    };

    try {
      await axios.put(
        `http://localhost:3000/movies/${id}`,
        updateMovie
      );
      toast.success("Cập nhật thành công");
      navigate("/list");
    } catch (error) {
      toast.error("Cập nhật thất bại");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Cập nhật phim</h1>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label className="block font-medium mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Poster</label>
          <input
            value={poster}
            onChange={(e) => setPoster(e.target.value)}
            type="text"
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Duration</label>
          <input
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            type="number"
            min={1}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Category</label>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            type="text"
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          Update
        </button>
      </form>
    </div>
  );
}

export default EditPage;
