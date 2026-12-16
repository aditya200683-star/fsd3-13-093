function Book(props) {
  return (
    <div className="max-w-xs rounded-xl overflow-hidden shadow-md bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <img 
        src={props.image} 
        alt={props.name} 
        className="w-full h-64 object-cover" 
      />
      
      <div className="p-4">
        <h1 className="text-lg font-bold text-gray-900 truncate">
          {props.name}
        </h1>
        
        <div className="mt-2 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-indigo-600">
            {props.price}
          </h2>
          
          <h2 className="text-sm font-medium text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full">
            ★ {props.rating}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Book;