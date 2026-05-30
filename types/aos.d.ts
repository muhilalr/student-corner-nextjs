declare module "aos" {
  type AosOptions = {
    duration?: number;
    once?: boolean;
  };

  const AOS: {
    init: (options?: AosOptions) => void;
  };

  export default AOS;
}
