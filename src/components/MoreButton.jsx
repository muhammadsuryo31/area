const MoreButton = ({style, title, reference}) => {
  return(
    <a href={reference} className={style}>
      {title}
    </a>
  )
};

export default MoreButton;
