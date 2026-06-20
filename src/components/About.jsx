import { motion } from "framer-motion";

const stats = [
  {
    number: "250+",
    label: "LeetCode Problems",
  },
  {
    number: "3+",
    label: "Major Projects",
  },
  {
    number: "5+",
    label: "Hackathons",
  },
  {
    number: "1",
    label: "Core Team Role",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center px-6 py-24 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-0 w-96 h-96 bg-purple-600 blur-[150px] opacity-10"></div>

      <div className="absolute right-0 bottom-0 w-96 h-96 bg-cyan-500 blur-[150px] opacity-10"></div>

      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-purple-500 uppercase tracking-widest mb-3">
            Get To Know Me
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            About Me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-3xl blur-xl opacity-40"></div>

              <div className="relative w-80 h-80 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center">
                <span className="text-8xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  S
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-3xl font-bold mb-6">
              Full Stack Developer &
              <span className="text-purple-500"> Problem Solver</span>
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              I'm a Computer Science Engineering student passionate about
              building impactful digital products and solving challenging
              problems through code.
            </p>

            <p className="text-gray-400 leading-8 mb-5">
              My primary focus is on Full Stack Development using React,
              Node.js, Express and MongoDB. I enjoy turning ideas into
              scalable applications with clean UI and efficient backend
              architecture.
            </p>

            <p className="text-gray-400 leading-8">
              Alongside development, I actively practice Data Structures
              and Algorithms, participate in hackathons, and contribute
              to technical communities.
            </p>
          </motion.div>

        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">

          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{
                scale: 1.05,
                y: -5,
              }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 text-center"
            >
              <h3 className="text-4xl font-bold text-purple-500 mb-2">
                {stat.number}
              </h3>

              <p className="text-gray-400 text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default About;