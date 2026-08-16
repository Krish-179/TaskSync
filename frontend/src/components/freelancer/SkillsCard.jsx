import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Plus, X } from "lucide-react";

export default function SkillsCard({ skills, loading, setSkills, onSave }) {
  const [skill, setSkill] = useState("");

  const addSkill = () => {
    const value = skill.trim();

    if (!value) return;

    if (skills.some((item) => item.toLowerCase() === value.toLowerCase())) {
      setSkill("");
      return;
    }

    setSkills([...skills, value]);
    setSkill("");
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        rounded-3xl
        border
        border-[#E9E5DD]
        bg-white
        p-6
      "
    >
      {/* Header */}

      <div>
        <h2 className="text-2xl font-semibold text-[#14171A]">Skills</h2>

        <p className="mt-2 text-sm text-[#8B877F]">
          Showcase your expertise to help clients discover you.
        </p>
      </div>

      {/* Add Skill */}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Sparkles
            size={18}
            className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-[#B5754A]
            "
          />

          <input
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add a skill..."
            className="
              w-full
              rounded-2xl
              border
              border-[#E9E5DD]
              bg-[#FCFBF9]
              py-3
              pl-11
              pr-4
              outline-none
              transition
              focus:border-[#B5754A]
              focus:bg-white
            "
          />
        </div>

        <button
          onClick={addSkill}
          className="
            flex
            items-center
            justify-center
            gap-2
            rounded-2xl
            bg-[#14171A]
            px-5
            py-3
            font-medium
            text-white
            transition
            hover:bg-[#25292D]
          "
        >
          <Plus size={18} />
          Add
        </button>
      </div>

      {/* Skills */}

      {skills.length > 0 ? (
        <div className="mt-8 flex flex-wrap gap-3">
          {skills.map((item, index) => (
            <div
              key={index}
              className="
                flex
                items-center
                gap-2
                rounded-full
                bg-[#F6F4F0]
                px-4
                py-2
              "
            >
              <span className="font-medium text-[#14171A]">{item}</span>

              <button
                onClick={() => removeSkill(index)}
                className="
                  rounded-full
                  p-0.5
                  transition
                  hover:bg-[#E9E5DD]
                "
              >
                <X size={15} className="text-[#8B877F]" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="
            mt-8
            rounded-2xl
            border
            border-dashed
            border-[#D8D3CB]
            bg-[#FCFBF9]
            py-10
            text-center
          "
        >
          <Sparkles size={28} className="mx-auto text-[#B5754A]" />

          <p className="mt-3 font-medium text-[#14171A]">No skills added yet</p>

          <p className="mt-1 text-sm text-[#8B877F]">
            Add your technical skills to improve your profile.
          </p>
        </div>
      )}
      <div
        className="
  mt-6
  flex
  justify-end
  border-t
  border-[#E9E5DD]
  pt-5
"
      >
        <button
          onClick={onSave}
          disabled={loading}
          className="
            rounded-xl
            bg-[#14171A]
            px-5
            py-3
            font-medium
            text-white
            transition-all
            duration-200
            hover:-translate-y-0.5
            hover:bg-[#25292D]
            hover:shadow-lg
            active:translate-y-0
            active:shadow-md
            disabled:opacity-60
            disabled:cursor-not-allowed
          " 
        >
          {loading ? "Saving..." : "Save Skills"}
        </button>
      </div>
    </motion.section>
  );
}
